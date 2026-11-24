# ADR-0001: One Core, Two Worlds (Deterministic Simulation & Production Execution)

- **Status**: Accepted
- **Date**: 2026-11-24
- **Author**: Somil Jha
- **Deciders**: Somil Jha
- **Technical Context**: Distributed systems portfolio core architecture ("The Workbench")

---

## 1. Context and Problem Statement

Most distributed systems demonstrations rely on synthetic mock visualizations or disconnected UI simulations that run logic entirely separate from any production server engine. When a bug or partition scenario is depicted in the browser, it is typically an approximation with no bearing on real operational behavior. Conversely, running live distributed clusters in production exposes users to flakiness, uncontrollable timing jitters, unreproducible race conditions, and heavy infrastructure costs.

We require a system demonstration that:
1. Proves actual distributed protocol correctness with zero hand-waving or fake animations.
2. Runs safely, zero-cost, and instantly inside any visitor's web browser.
3. Allows precise bug reproduction and fault schedule replay from a deterministic pseudo-random seed.
4. Directly shares identical protocol logic with a live multi-node Docker deployment without code divergence.

---

## 2. Decision: "One Core, Two Worlds"

We adopt the architecture pioneered by FoundationDB, TigerBeetle, and the Crucible testbed: **Strict separation of pure protocol state transition logic from execution environments**.

### The Core: `crates/raft-core`
- **Pure State Machine**: Zero I/O, zero wall-clock reads (`std::time::Instant::now()` is strictly forbidden), zero system calls, zero background thread spawning.
- **Explicit Inputs (Events)**:
  - `MessageReceived { from: NodeId, msg: RaftMessage }`
  - `TimerFired { timer_id: TimerKind }`
  - `ClientRequest { id: RequestId, command: Vec<u8> }`
- **Explicit Outputs (Actions)**:
  - `SendMessage { to: NodeId, msg: RaftMessage }`
  - `SetTimer { timer_id: TimerKind, duration_ticks: u64 }`
  - `CancelTimer { timer_id: TimerKind }`
  - `ApplyEntry { index: LogIndex, term: Term, command: Vec<u8> }`
  - `EmitTraceEvent { event: ProtocolEvent }`

### World A: The In-Browser Deterministic Simulation
- `crates/raft-core` is compiled directly to WebAssembly (`wasm32-unknown-unknown`).
- A deterministic virtual scheduler (`crucible-sim`) drives virtual time (jump-on-idle) and virtual network message passing.
- Seeded pseudo-randomness (`rand_chacha::ChaCha8Rng`) governs packet drops, message reordering, latency jitter, node crashes, and network partitions.
- Every run is completely reproducible: passing `?seed=42891` produces the exact bit-for-bit event sequence in any browser.

### World B: The Production Native Cluster
- The exact same crate `raft-core` runs natively in x86-64 / ARM64 Linux Docker containers.
- A thin I/O shell (`crates/raft-node`) wraps the core using `tokio` (TCP sockets, real timers, and disk WAL).
- The state machine receives events from Tokio network channels and timers, and executes emitted actions over real OS network primitives.

```
                    ┌────────────────────────┐
                    │    crates/raft-core    │
                    │   (Pure Rust Crate)    │
                    │   Zero I/O, Zero Clock │
                    └───────────┬────────────┘
                                │
               ┌────────────────┴────────────────┐
               ▼                                 ▼
    ┌──────────────────────┐          ┌──────────────────────┐
    │       World A        │          │       World B        │
    │  Browser Simulation  │          │   Native Production  │
    ├──────────────────────┤          ├──────────────────────┤
    │ Target: WASM         │          │ Target: Native ELF   │
    │ Driver: crucible-sim │          │ Driver: Tokio I/O    │
    │ Network: Virtual Bus │          │ Network: TCP / gRPC  │
    │ Time: Jump-on-Idle   │          │ Time: POSIX Monoclock│
    │ Faults: Seed-Driven  │          │ Faults: Chaos Daemon │
    └──────────────────────┘          └──────────────────────┘
```

---

## 3. Scope of Protocol (v1)

To guarantee uncompromising correctness and model-checkability:
- **Membership**: Fixed 5-node cluster configuration ($N=5$, quorum size $Q=3$).
- **Core Operations**:
  - Leader Election with randomized election timeouts.
  - Heartbeats and AppendEntries replication.
  - Linearizable Read/Write commit quorum tracking.
  - Volatile & persistent state invariants.
- **Deferred for v2**: Dynamic membership reconfiguration and snapshot log compaction. A verified, compact protocol beats a broad, unstable one.

---

## 4. Verification and Receipt Layer

Every execution in either World produces an identical structured trace:
1. **WGL Linearizability Checker**: Formally verifies strict serializability and real-time order consistency of applied key-value commands.
2. **Elle Cycle Detection**: Checks read-write dependency graphs for anomalies ($G_0$, $G_1$, $G_{\text{single}}$).
3. **Delta Debugging**: When an intentional or induced bug occurs, causal slicing shrinks the multi-thousand event failure history down to the minimal sub-sequence of 4–5 operations that trigger the bug.
4. **CI Formal Verification**: A TLA+ specification (`spec/raft.tla`) is model-checked in continuous integration with TLC across thousands of states.

---

## 5. Consequences

### Positive
- **Indisputable Proof**: Visitors can inspect and run the identical consensus engine in their browser that operates the Docker cluster.
- **Bug Replayability**: Any failure recorded live or simulated can be exported as a JSON seed + event trace and shared via URL (`/cluster?seed=0xDEADBEEF`).
- **Zero Hosting Cost for Core Demo**: 95% of visitor interactions happen client-side in Web Workers + WASM, requiring zero backend compute.
- **Graceful Degradation**: If backend servers or Docker clusters are stopped or cold-starting, the client-side deterministic simulation remains 100% operational.

### Trade-offs & Mitigations
- **Discipline Required**: Developers must never introduce `std::time::Instant`, file system calls, or threads into `raft-core`. 
  - *Mitigation*: Clippy rules and `wasm32-unknown-unknown` compilation targets in CI enforce no-std / zero-I/O compliance.
