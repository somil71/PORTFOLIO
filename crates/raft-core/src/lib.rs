//! # raft-core
//! Pure deterministic Raft consensus state machine without I/O, clocks, or threads.

use serde::{Deserialize, Serialize};

pub type NodeId = u64;
pub type Term = u64;
pub type LogIndex = u64;

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct LogEntry {
    pub term: Term,
    pub index: LogIndex,
    pub data: Vec<u8>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum Role {
    Follower,
    Candidate,
    Leader,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub enum TimerKind {
    Election,
    Heartbeat,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub enum Message {
    RequestVoteArgs {
        term: Term,
        candidate_id: NodeId,
        last_log_index: LogIndex,
        last_log_term: Term,
    },
    RequestVoteReply {
        term: Term,
        vote_granted: bool,
    },
    AppendEntriesArgs {
        term: Term,
        leader_id: NodeId,
        prev_log_index: LogIndex,
        prev_log_term: Term,
        entries: Vec<LogEntry>,
        leader_commit: LogIndex,
    },
    AppendEntriesReply {
        term: Term,
        success: bool,
        match_index: LogIndex,
    },
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub enum Event {
    MessageReceived { from: NodeId, msg: Message },
    TimerFired { kind: TimerKind },
    ClientRequest { data: Vec<u8> },
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub enum Action {
    SendMessage { to: NodeId, msg: Message },
    BroadcastMessage { msg: Message },
    SetTimer { kind: TimerKind, duration_ticks: u64 },
    CancelTimer { kind: TimerKind },
    ApplyEntry { index: LogIndex, term: Term, data: Vec<u8> },
    StateChanged { role: Role, term: Term, leader_id: Option<NodeId> },
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RaftNode {
    pub id: NodeId,
    pub peers: Vec<NodeId>,
    pub current_term: Term,
    pub voted_for: Option<NodeId>,
    pub log: Vec<LogEntry>,
    pub commit_index: LogIndex,
    pub last_applied: LogIndex,
    pub role: Role,
    pub leader_id: Option<NodeId>,
    pub votes_received: Vec<NodeId>,
    pub next_index: Vec<(NodeId, LogIndex)>,
    pub match_index: Vec<(NodeId, LogIndex)>,
    pub election_timeout_ticks: u64,
    pub heartbeat_interval_ticks: u64,
}

impl RaftNode {
    pub fn new(id: NodeId, peers: Vec<NodeId>, election_timeout_ticks: u64, heartbeat_interval_ticks: u64) -> (Self, Vec<Action>) {
        let node = Self {
            id,
            peers,
            current_term: 0,
            voted_for: None,
            log: vec![LogEntry { term: 0, index: 0, data: vec![] }], // 1-based sentinel
            commit_index: 0,
            last_applied: 0,
            role: Role::Follower,
            leader_id: None,
            votes_received: Vec::new(),
            next_index: Vec::new(),
            match_index: Vec::new(),
            election_timeout_ticks,
            heartbeat_interval_ticks,
        };
        let mut actions = Vec::new();
        actions.push(Action::SetTimer {
            kind: TimerKind::Election,
            duration_ticks: node.election_timeout_ticks,
        });
        actions.push(Action::StateChanged {
            role: node.role,
            term: node.current_term,
            leader_id: node.leader_id,
        });
        (node, actions)
    }

    pub fn last_log_index(&self) -> LogIndex {
        self.log.last().map(|e| e.index).unwrap_or(0)
    }

    pub fn last_log_term(&self) -> Term {
        self.log.last().map(|e| e.term).unwrap_or(0)
    }

    pub fn step(&mut self, event: Event) -> Vec<Action> {
        let mut actions = Vec::new();
        match event {
            Event::TimerFired { kind } => self.handle_timer(kind, &mut actions),
            Event::MessageReceived { from, msg } => self.handle_message(from, msg, &mut actions),
            Event::ClientRequest { data } => self.handle_client_request(data, &mut actions),
        }
        actions
    }

    fn handle_timer(&mut self, kind: TimerKind, actions: &mut Vec<Action>) {
        match kind {
            TimerKind::Election => {
                if self.role != Role::Leader {
                    self.start_election(actions);
                }
            }
            TimerKind::Heartbeat => {
                if self.role == Role::Leader {
                    self.broadcast_heartbeats(actions);
                    actions.push(Action::SetTimer {
                        kind: TimerKind::Heartbeat,
                        duration_ticks: self.heartbeat_interval_ticks,
                    });
                }
            }
        }
    }

    fn start_election(&mut self, actions: &mut Vec<Action>) {
        self.role = Role::Candidate;
        self.current_term += 1;
        self.voted_for = Some(self.id);
        self.votes_received = vec![self.id];
        self.leader_id = None;

        actions.push(Action::SetTimer {
            kind: TimerKind::Election,
            duration_ticks: self.election_timeout_ticks,
        });
        actions.push(Action::StateChanged {
            role: self.role,
            term: self.current_term,
            leader_id: None,
        });

        let last_log_index = self.last_log_index();
        let last_log_term = self.last_log_term();

        // Check if single node cluster
        if self.votes_received.len() > (self.peers.len() + 1) / 2 {
            self.become_leader(actions);
            return;
        }

        for peer in &self.peers {
            actions.push(Action::SendMessage {
                to: *peer,
                msg: Message::RequestVoteArgs {
                    term: self.current_term,
                    candidate_id: self.id,
                    last_log_index,
                    last_log_term,
                },
            });
        }
    }

    fn become_leader(&mut self, actions: &mut Vec<Action>) {
        self.role = Role::Leader;
        self.leader_id = Some(self.id);
        actions.push(Action::CancelTimer { kind: TimerKind::Election });
        actions.push(Action::SetTimer {
            kind: TimerKind::Heartbeat,
            duration_ticks: self.heartbeat_interval_ticks,
        });
        actions.push(Action::StateChanged {
            role: self.role,
            term: self.current_term,
            leader_id: self.leader_id,
        });

        let last_index = self.last_log_index();
        self.next_index = self.peers.iter().map(|p| (*p, last_index + 1)).collect();
        self.match_index = self.peers.iter().map(|p| (*p, 0)).collect();

        self.broadcast_heartbeats(actions);
    }

    fn broadcast_heartbeats(&mut self, actions: &mut Vec<Action>) {
        let last_index = self.last_log_index();
        let _last_term = self.last_log_term();

        for peer in &self.peers {
            let p_next = self.next_index.iter().find(|(p, _)| p == peer).map(|(_, i)| *i).unwrap_or(last_index + 1);
            let prev_log_index = p_next.saturating_sub(1);
            let prev_log_term = self.log.get(prev_log_index as usize).map(|e| e.term).unwrap_or(0);
            let entries = if last_index >= p_next {
                self.log[p_next as usize..].to_vec()
            } else {
                Vec::new()
            };

            actions.push(Action::SendMessage {
                to: *peer,
                msg: Message::AppendEntriesArgs {
                    term: self.current_term,
                    leader_id: self.id,
                    prev_log_index,
                    prev_log_term,
                    entries,
                    leader_commit: self.commit_index,
                },
            });
        }
    }

    fn handle_message(&mut self, from: NodeId, msg: Message, actions: &mut Vec<Action>) {
        match msg {
            Message::RequestVoteArgs { term, candidate_id, last_log_index, last_log_term } => {
                if term > self.current_term {
                    self.current_term = term;
                    self.role = Role::Follower;
                    self.voted_for = None;
                    self.leader_id = None;
                    actions.push(Action::StateChanged {
                        role: self.role,
                        term: self.current_term,
                        leader_id: None,
                    });
                }

                let mut vote_granted = false;
                if term == self.current_term && (self.voted_for.is_none() || self.voted_for == Some(candidate_id)) {
                    let my_last_index = self.last_log_index();
                    let my_last_term = self.last_log_term();
                    let log_ok = last_log_term > my_last_term || (last_log_term == my_last_term && last_log_index >= my_last_index);
                    if log_ok {
                        vote_granted = true;
                        self.voted_for = Some(candidate_id);
                        actions.push(Action::SetTimer {
                            kind: TimerKind::Election,
                            duration_ticks: self.election_timeout_ticks,
                        });
                    }
                }

                actions.push(Action::SendMessage {
                    to: from,
                    msg: Message::RequestVoteReply {
                        term: self.current_term,
                        vote_granted,
                    },
                });
            }

            Message::RequestVoteReply { term, vote_granted } => {
                if term > self.current_term {
                    self.current_term = term;
                    self.role = Role::Follower;
                    self.voted_for = None;
                    self.leader_id = None;
                    actions.push(Action::StateChanged {
                        role: self.role,
                        term: self.current_term,
                        leader_id: None,
                    });
                    return;
                }

                if self.role == Role::Candidate && term == self.current_term && vote_granted {
                    if !self.votes_received.contains(&from) {
                        self.votes_received.push(from);
                    }
                    let total_nodes = self.peers.len() + 1;
                    if self.votes_received.len() > total_nodes / 2 {
                        self.become_leader(actions);
                    }
                }
            }

            Message::AppendEntriesArgs { term, leader_id, prev_log_index, prev_log_term, entries, leader_commit } => {
                if term > self.current_term {
                    self.current_term = term;
                    self.role = Role::Follower;
                    self.voted_for = None;
                    actions.push(Action::StateChanged {
                        role: self.role,
                        term: self.current_term,
                        leader_id: Some(leader_id),
                    });
                }

                if term < self.current_term {
                    actions.push(Action::SendMessage {
                        to: from,
                        msg: Message::AppendEntriesReply {
                            term: self.current_term,
                            success: false,
                            match_index: self.last_log_index(),
                        },
                    });
                    return;
                }

                // Valid heartbeat/message from leader
                self.leader_id = Some(leader_id);
                if self.role != Role::Follower {
                    self.role = Role::Follower;
                    actions.push(Action::StateChanged {
                        role: self.role,
                        term: self.current_term,
                        leader_id: Some(leader_id),
                    });
                }
                actions.push(Action::SetTimer {
                    kind: TimerKind::Election,
                    duration_ticks: self.election_timeout_ticks,
                });

                // Check prev log match
                if prev_log_index > self.last_log_index() || self.log.get(prev_log_index as usize).map(|e| e.term).unwrap_or(0) != prev_log_term {
                    actions.push(Action::SendMessage {
                        to: from,
                        msg: Message::AppendEntriesReply {
                            term: self.current_term,
                            success: false,
                            match_index: self.last_log_index(),
                        },
                    });
                    return;
                }

                // Append new entries
                let mut insert_index = prev_log_index + 1;
                for entry in entries {
                    if (insert_index as usize) < self.log.len() {
                        if self.log[insert_index as usize].term != entry.term {
                            self.log.truncate(insert_index as usize);
                            self.log.push(entry);
                        }
                    } else {
                        self.log.push(entry);
                    }
                    insert_index += 1;
                }

                // Update commit index
                if leader_commit > self.commit_index {
                    self.commit_index = leader_commit.min(self.last_log_index());
                    self.apply_committed_entries(actions);
                }

                actions.push(Action::SendMessage {
                    to: from,
                    msg: Message::AppendEntriesReply {
                        term: self.current_term,
                        success: true,
                        match_index: self.last_log_index(),
                    },
                });
            }

            Message::AppendEntriesReply { term, success, match_index } => {
                if term > self.current_term {
                    self.current_term = term;
                    self.role = Role::Follower;
                    self.voted_for = None;
                    self.leader_id = None;
                    actions.push(Action::StateChanged {
                        role: self.role,
                        term: self.current_term,
                        leader_id: None,
                    });
                    return;
                }

                if self.role == Role::Leader && term == self.current_term {
                    if success {
                        if let Some((_, m)) = self.match_index.iter_mut().find(|(p, _)| *p == from) {
                            *m = (*m).max(match_index);
                        }
                        if let Some((_, n)) = self.next_index.iter_mut().find(|(p, _)| *p == from) {
                            *n = match_index + 1;
                        }

                        // Check quorum commit
                        let mut matches: Vec<LogIndex> = self.match_index.iter().map(|(_, m)| *m).collect();
                        matches.push(self.last_log_index());
                        matches.sort_unstable();
                        let majority_match = matches[matches.len() / 2];

                        if majority_match > self.commit_index && self.log.get(majority_match as usize).map(|e| e.term).unwrap_or(0) == self.current_term {
                            self.commit_index = majority_match;
                            self.apply_committed_entries(actions);
                        }
                    } else {
                        if let Some((_, n)) = self.next_index.iter_mut().find(|(p, _)| *p == from) {
                            if *n > 1 {
                                *n -= 1;
                            }
                        }
                    }
                }
            }
        }
    }

    fn handle_client_request(&mut self, data: Vec<u8>, actions: &mut Vec<Action>) {
        if self.role != Role::Leader {
            return;
        }

        let new_index = self.last_log_index() + 1;
        let entry = LogEntry {
            term: self.current_term,
            index: new_index,
            data,
        };
        self.log.push(entry);

        if self.peers.is_empty() {
            self.commit_index = new_index;
            self.apply_committed_entries(actions);
        } else {
            self.broadcast_heartbeats(actions);
        }
    }

    fn apply_committed_entries(&mut self, actions: &mut Vec<Action>) {
        while self.last_applied < self.commit_index {
            self.last_applied += 1;
            if let Some(entry) = self.log.get(self.last_applied as usize) {
                actions.push(Action::ApplyEntry {
                    index: entry.index,
                    term: entry.term,
                    data: entry.data.clone(),
                });
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_initialization() {
        let (node, actions) = RaftNode::new(1, vec![2, 3, 4, 5], 150, 50);
        assert_eq!(node.role, Role::Follower);
        assert_eq!(node.current_term, 0);
        assert_eq!(actions.len(), 2);
    }

    #[test]
    fn test_election_timeout_becomes_candidate() {
        let (mut node, _) = RaftNode::new(1, vec![2, 3, 4, 5], 150, 50);
        let actions = node.step(Event::TimerFired { kind: TimerKind::Election });
        assert_eq!(node.role, Role::Candidate);
        assert_eq!(node.current_term, 1);
        let vote_msgs: Vec<_> = actions.into_iter().filter(|a| matches!(a, Action::SendMessage { .. })).collect();
        assert_eq!(vote_msgs.len(), 4);
    }

    #[test]
    fn test_candidate_becomes_leader_on_quorum() {
        let (mut node, _) = RaftNode::new(1, vec![2, 3, 4, 5], 150, 50);
        node.step(Event::TimerFired { kind: TimerKind::Election });
        
        // Node 2 grants vote
        let _actions2 = node.step(Event::MessageReceived {
            from: 2,
            msg: Message::RequestVoteReply { term: 1, vote_granted: true },
        });
        assert_eq!(node.role, Role::Candidate); // 2 votes (1 and 2), quorum is 3

        // Node 3 grants vote -> majority reached (3 of 5)
        let actions3 = node.step(Event::MessageReceived {
            from: 3,
            msg: Message::RequestVoteReply { term: 1, vote_granted: true },
        });
        assert_eq!(node.role, Role::Leader);
        assert!(actions3.iter().any(|a| matches!(a, Action::StateChanged { role: Role::Leader, .. })));
    }

    #[test]
    fn test_replication_and_quorum_commit() {
        let (mut leader, _) = RaftNode::new(1, vec![2, 3, 4, 5], 150, 50);
        leader.step(Event::TimerFired { kind: TimerKind::Election });
        leader.step(Event::MessageReceived { from: 2, msg: Message::RequestVoteReply { term: 1, vote_granted: true } });
        leader.step(Event::MessageReceived { from: 3, msg: Message::RequestVoteReply { term: 1, vote_granted: true } });
        assert_eq!(leader.role, Role::Leader);

        // Client writes entry
        let _actions = leader.step(Event::ClientRequest { data: b"SOMIL".to_vec() });
        assert_eq!(leader.last_log_index(), 1);
        assert_eq!(leader.commit_index, 0); // Not committed yet

        // Follower 2 replies success
        let _reply_actions = leader.step(Event::MessageReceived {
            from: 2,
            msg: Message::AppendEntriesReply { term: 1, success: true, match_index: 1 },
        });

        // 1 (leader) and 2 match index 1 -> quorum of 5 is 3, need one more
        assert_eq!(leader.commit_index, 0);

        // Follower 3 replies success -> quorum reached!
        let commit_actions = leader.step(Event::MessageReceived {
            from: 3,
            msg: Message::AppendEntriesReply { term: 1, success: true, match_index: 1 },
        });
        assert_eq!(leader.commit_index, 1);
        assert!(commit_actions.iter().any(|a| matches!(a, Action::ApplyEntry { index: 1, .. })));
    }
}
