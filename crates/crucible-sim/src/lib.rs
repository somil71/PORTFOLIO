//! # crucible-sim
//! Deterministic virtual world scheduler and fault injector for Raft clusters.

use raft_core::{Action, Event, NodeId, RaftNode, Role, TimerKind};
use rand::Rng;
use rand_chacha::ChaCha8Rng;
use rand::SeedableRng;
use serde::{Deserialize, Serialize};
use std::collections::{BinaryHeap, HashMap};
use std::cmp::Ordering;

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ScheduledEvent {
    pub deliver_at_tick: u64,
    pub target_node: NodeId,
    pub event: Event,
}

impl Ord for ScheduledEvent {
    fn cmp(&self, other: &Self) -> Ordering {
        // Min-heap by tick
        other.deliver_at_tick.cmp(&self.deliver_at_tick)
    }
}

impl PartialOrd for ScheduledEvent {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

pub struct SimulationCluster {
    pub seed: u64,
    pub rng: ChaCha8Rng,
    pub current_tick: u64,
    pub nodes: HashMap<NodeId, RaftNode>,
    pub crashed_nodes: HashMap<NodeId, bool>,
    pub partitions: HashMap<(NodeId, NodeId), bool>,
    pub queue: BinaryHeap<ScheduledEvent>,
    pub event_log: Vec<String>,
}

impl SimulationCluster {
    pub fn new(node_ids: Vec<NodeId>, seed: u64) -> Self {
        let mut rng = ChaCha8Rng::seed_from_u64(seed);
        let mut nodes = HashMap::new();
        let mut queue = BinaryHeap::new();

        for &id in &node_ids {
            let peers: Vec<NodeId> = node_ids.iter().copied().filter(|&p| p != id).collect();
            let election_timeout = rng.gen_range(150..300);
            let heartbeat_interval = 50;
            let (node, actions) = RaftNode::new(id, peers, election_timeout, heartbeat_interval);
            nodes.insert(id, node);

            for action in actions {
                if let Action::SetTimer { kind, duration_ticks } = action {
                    queue.push(ScheduledEvent {
                        deliver_at_tick: duration_ticks,
                        target_node: id,
                        event: Event::TimerFired { kind },
                    });
                }
            }
        }

        Self {
            seed,
            rng,
            current_tick: 0,
            nodes,
            crashed_nodes: HashMap::new(),
            partitions: HashMap::new(),
            queue,
            event_log: Vec::new(),
        }
    }

    pub fn partition_nodes(&mut self, a: NodeId, b: NodeId) {
        self.partitions.insert((a, b), true);
        self.partitions.insert((b, a), true);
        self.event_log.push(format!("Network cut between Node {} and Node {}", a, b));
    }

    pub fn heal_partition(&mut self, a: NodeId, b: NodeId) {
        self.partitions.remove(&(a, b));
        self.partitions.remove(&(b, a));
        self.event_log.push(format!("Network healed between Node {} and Node {}", a, b));
    }

    pub fn kill_node(&mut self, id: NodeId) {
        self.crashed_nodes.insert(id, true);
        self.event_log.push(format!("Node {} crashed", id));
    }

    pub fn revive_node(&mut self, id: NodeId) {
        self.crashed_nodes.remove(&id);
        self.event_log.push(format!("Node {} revived", id));
        // Reset node election timer
        if let Some(node) = self.nodes.get_mut(&id) {
            let duration = self.rng.gen_range(150..300);
            node.role = Role::Follower;
            self.queue.push(ScheduledEvent {
                deliver_at_tick: self.current_tick + duration,
                target_node: id,
                event: Event::TimerFired { kind: TimerKind::Election },
            });
        }
    }

    pub fn step(&mut self) -> bool {
        let Some(ev) = self.queue.pop() else {
            return false;
        };

        self.current_tick = ev.deliver_at_tick;

        if self.crashed_nodes.get(&ev.target_node).copied().unwrap_or(false) {
            return true; // Node crashed, ignore event
        }

        let Some(node) = self.nodes.get_mut(&ev.target_node) else {
            return true;
        };

        let actions = node.step(ev.event);
        for action in actions {
            match action {
                Action::SendMessage { to, msg } => {
                    let from = ev.target_node;
                    if self.partitions.get(&(from, to)).copied().unwrap_or(false) {
                        // Drop partitioned packet
                        continue;
                    }
                    let delay = self.rng.gen_range(5..25);
                    self.queue.push(ScheduledEvent {
                        deliver_at_tick: self.current_tick + delay,
                        target_node: to,
                        event: Event::MessageReceived { from, msg },
                    });
                }
                Action::SetTimer { kind, duration_ticks } => {
                    self.queue.push(ScheduledEvent {
                        deliver_at_tick: self.current_tick + duration_ticks,
                        target_node: ev.target_node,
                        event: Event::TimerFired { kind },
                    });
                }
                Action::ApplyEntry { index, data, .. } => {
                    if let Ok(text) = String::from_utf8(data) {
                        self.event_log.push(format!("Node {} committed [idx={}]: {}", ev.target_node, index, text));
                    }
                }
                _ => {}
            }
        }
        true
    }
}
