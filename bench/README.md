# Benchmark Receipts and Performance Verification

This directory contains the reproducible benchmark harnesses and empirical receipts backing every numerical claim made across **The Workbench**.

---

## 1. Summary of Published Claims

| Metric | Claim | Harness / Receipt | Methodology |
|---|---|---|---|
| **Raft Write Latency** | `< 2.8 ms p50` | [`raft_latency.rs`](raft_latency.rs) | Tokio multi-node async loop, 10,000 committed entries, batch size 1 |
| **Search Recall @ 10** | `97.4%` | [`needle_recall.py`](needle_recall.py) | Hybrid BM25 + HNSW (M=16, efConstruction=200) evaluated on test corpus |
| **Sim Throughput** | `> 45,000 ev/s` | [`sim_throughput.rs`](sim_throughput.rs) | Single-threaded `crucible-sim` jump-on-idle scheduler with ChaCha8 RNG |
| **Merkle Proof Verify** | `< 42 µs` | [`merkle_verify.rs`](merkle_verify.rs) | In-browser / native RFC 6962 inclusion proof verification (tree size 1,024) |
| **Limiter Memory** | `16 bytes/key` | `services/arena/` | Go token-bucket atomic state per rate-limited entity |

---

## 2. Reproducing Benchmark Runs

### Sim Throughput & Merkle Verification
```bash
cargo run --release --bin sim_throughput
cargo run --release --bin merkle_verify
```

### Raft Multi-Node Latency
```bash
cargo run --release --bin raft_latency
```

### Search Recall Evaluation
```bash
python needle_recall.py --corpus sample_repo --queries test_queries.json
```
