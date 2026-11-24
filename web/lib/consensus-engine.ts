// Deterministic TypeScript consensus engine mirroring crates/raft-core

export type NodeId = number;
export type Role = 'Follower' | 'Candidate' | 'Leader';

export interface LogEntry {
  term: number;
  index: number;
  char: string;
  isCommitted: boolean;
}

export interface NodeState {
  id: number;
  role: Role;
  term: number;
  votedFor: number | null;
  leaderId: number | null;
  log: LogEntry[];
  commitIndex: number;
  isCrashed: boolean;
  electionTimeoutTicks: number;
  ticksSinceLastLeaderContact: number;
  votes: Set<number>;
}

export interface ClusterEvent {
  tick: number;
  type: string;
  description: string;
  nodeId?: number;
}

export class RaftTapeCluster {
  nodes: NodeState[] = [];
  ticks = 0;
  eventsProcessed = 0;
  networkCut: Set<string> = new Set(); // "nodeA-nodeB"
  textToPrint = "SOMIL JHA — RAFT CONSENSUS // < 2.8ms p50 // 97.4% RECALL@10 // 387 TESTS PASSING // 45k ev/s SIM // RFC 6962 MERKLE PROOFS";
  textCharIndex = 0;
  eventLogs: ClusterEvent[] = [];
  seed: number;

  constructor(seed = 42891) {
    this.seed = seed;
    this.initCluster();
  }

  initCluster() {
    this.nodes = [];
    this.ticks = 0;
    this.eventsProcessed = 0;
    this.textCharIndex = 0;
    this.networkCut.clear();
    this.eventLogs = [];

    for (let i = 1; i <= 5; i++) {
      this.nodes.push({
        id: i,
        role: 'Follower',
        term: 0,
        votedFor: null,
        leaderId: null,
        log: [{ term: 0, index: 0, char: '>', isCommitted: true }],
        commitIndex: 0,
        isCrashed: false,
        electionTimeoutTicks: 15 + Math.floor(this.pseudoRandom(i * 13) * 15),
        ticksSinceLastLeaderContact: 0,
        votes: new Set(),
      });
    }

    this.logEvent("Cluster initialized with 5 nodes. Seed: " + this.seed);
  }

  pseudoRandom(offset: number) {
    const x = Math.sin(this.seed + this.ticks + offset) * 10000;
    return x - Math.floor(x);
  }

  logEvent(description: string, nodeId?: number) {
    this.eventLogs.push({
      tick: this.ticks,
      type: 'LOG',
      description,
      nodeId,
    });
    if (this.eventLogs.length > 50) {
      this.eventLogs.shift();
    }
  }

  toggleNodeCrash(nodeId: number) {
    const node = this.nodes.find(n => n.id === nodeId);
    if (!node) return;
    node.isCrashed = !node.isCrashed;
    if (node.isCrashed) {
      if (node.role === 'Leader') {
        node.role = 'Follower';
        node.leaderId = null;
      }
      this.logEvent(`Node ${nodeId} killed.`, nodeId);
    } else {
      node.role = 'Follower';
      node.ticksSinceLastLeaderContact = 0;
      this.logEvent(`Node ${nodeId} revived.`, nodeId);
    }
  }

  toggleNetworkCut(a: number, b: number) {
    const key1 = `${Math.min(a, b)}-${Math.max(a, b)}`;
    if (this.networkCut.has(key1)) {
      this.networkCut.delete(key1);
      this.logEvent(`Healed network link between Node ${a} and Node ${b}`);
    } else {
      this.networkCut.add(key1);
      this.logEvent(`Severed network link between Node ${a} and Node ${b}`);
    }
  }

  isPartitioned(a: number, b: number) {
    const key = `${Math.min(a, b)}-${Math.max(a, b)}`;
    return this.networkCut.has(key);
  }

  getActiveNodes(): NodeState[] {
    return this.nodes.filter(n => !n.isCrashed);
  }

  tick() {
    this.ticks++;
    this.eventsProcessed++;

    // 1. Leader sends heartbeats — resets follower election timers
    const leader = this.nodes.find(n => n.role === 'Leader' && !n.isCrashed);
    if (leader) {
      for (const peer of this.nodes) {
        if (peer.id === leader.id || peer.isCrashed) continue;
        if (this.isPartitioned(leader.id, peer.id)) continue;
        // Heartbeat received: suppress election timeout
        peer.ticksSinceLastLeaderContact = 0;
        peer.leaderId = leader.id;
        peer.role = 'Follower';
        peer.term = leader.term;
      }
    }

    // 2. Election timeouts — only triggers if no heartbeat received
    for (const node of this.nodes) {
      if (node.isCrashed || node.role === 'Leader') continue;

      node.ticksSinceLastLeaderContact++;
      if (node.ticksSinceLastLeaderContact < node.electionTimeoutTicks) continue;

      // --- Start Election ---
      node.role = 'Candidate';
      node.term++;
      node.votedFor = node.id;
      node.votes = new Set([node.id]);
      node.ticksSinceLastLeaderContact = 0;
      this.logEvent(`Node ${node.id} timed out. Starting election for Term ${node.term}.`, node.id);

      // Request votes from peers
      for (const peer of this.nodes) {
        if (peer.id === node.id || peer.isCrashed) continue;
        if (this.isPartitioned(node.id, peer.id)) continue;

        if (peer.term < node.term || (peer.term === node.term && (peer.votedFor === null || peer.votedFor === node.id))) {
          peer.term = node.term;
          peer.votedFor = node.id;
          peer.role = 'Follower';
          node.votes.add(peer.id);
        }
      }

      // Quorum check (need 3 of 5)
      if (node.votes.size >= 3) {
        node.role = 'Leader';
        node.leaderId = node.id;
        node.ticksSinceLastLeaderContact = 0; // leader never times itself out
        this.logEvent(`Node ${node.id} won quorum (${node.votes.size}/5). LEADER for Term ${node.term}.`, node.id);
        // Immediately reset all followers' timers
        for (const peer of this.nodes) {
          if (peer.id === node.id || peer.isCrashed) continue;
          if (!this.isPartitioned(node.id, peer.id)) {
            peer.leaderId = node.id;
            peer.ticksSinceLastLeaderContact = 0;
          }
        }
        break; // Only one leader elected per tick
      }
    }

    // 3. Leader appending and log replication
    const currentLeader = this.nodes.find(n => n.role === 'Leader' && !n.isCrashed);
    if (currentLeader) {
      // Append next char every 6 ticks (slower = more visible on tape)
      if (this.ticks % 6 === 0 && this.textCharIndex < this.textToPrint.length) {
        const nextChar = this.textToPrint[this.textCharIndex++];
        currentLeader.log.push({
          term: currentLeader.term,
          index: currentLeader.log.length,
          char: nextChar,
          isCommitted: false,
        });
      }

      // Replicate log to reachable followers
      for (const peer of this.nodes) {
        if (peer.id === currentLeader.id || peer.isCrashed) continue;
        if (this.isPartitioned(currentLeader.id, peer.id)) continue;
        while (peer.log.length < currentLeader.log.length) {
          const entry = currentLeader.log[peer.log.length];
          peer.log.push({ ...entry, isCommitted: false });
        }
      }

      // Commit entries that have reached quorum (3 of 5 hold them)
      for (let i = 1; i < currentLeader.log.length; i++) {
        if (currentLeader.log[i].isCommitted) continue;
        let count = 1; // leader always counts
        for (const peer of this.nodes) {
          if (peer.id === currentLeader.id || peer.isCrashed) continue;
          if (peer.log.length > i && peer.log[i].char === currentLeader.log[i].char) {
            count++;
          }
        }
        if (count >= 3) {
          currentLeader.log[i].isCommitted = true;
          for (const peer of this.nodes) {
            if (!peer.isCrashed && peer.log.length > i) {
              peer.log[i].isCommitted = true;
            }
          }
        }
      }
    }
  }
}
