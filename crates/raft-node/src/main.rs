//! # raft-node
//! Native execution shell around raft-core using Tokio for network I/O.

use raft_core::RaftNode;

#[tokio::main]
async fn main() {
    println!("Starting native raft-node wrapper (World B)...");
    let (node, _) = RaftNode::new(1, vec![2, 3, 4, 5], 150, 50);
    println!("Node {} initialized in role {:?}", node.id, node.role);
}
