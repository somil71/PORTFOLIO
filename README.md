# Somil Jha — Personal Portfolio

The Next.js site in `web/` introduces Somil and brings together his software projects, academic research, skills and community work. The homepage features Needle, Zenith, IGNITE Techfest and Echoes of the Forgotten. Visitors can search the wider directory by name or technology.

- [Homepage and events](web/app/page.tsx)
- [Project directory content and case studies](web/lib/portfolio.ts)
- [Frontend setup and scripts](web/package.json)

Run `npm ci` and `npm run dev` from `web/` to start the site. Run `npm run build` there to export it to `web/out/`.

The six leading case studies include scoped evidence snapshots in `web/public/portfolio/evidence/`. Needle search captures and the Crucible core test run were recorded on 1 December 2026; Tessera includes a fresh comparison of saved development outputs. Source extracts are identified separately from executed checks. Set `NEXT_PUBLIC_SITE_URL` during the build when deploying under a different canonical domain. Sharing images and the favicon are in `web/public/`.

## The original Workbench design

The notes below describe the earlier systems-demo concept. They document its intended architecture and benchmark targets. The current portfolio presents individual projects on their own pages.

> *Most portfolios describe work. This one runs it.*
>
> Somil Jha — Distributed Systems, Systems Programming & Consensus Engineering.

---

## 1. The Thesis

The site is not a brochure. It is a live distributed systems testbed running on the visitor's machine:
- **Hero (Five Tapes)**: A deterministic 5-node consensus cluster running on paper tape. Your browser runs the state machine. Kill nodes, cut wires, or break quorum. The page cannot even print my name without reaching consensus.
- **Room 1: Cluster Lab**: Deterministic simulation with seeded fault injection, live WGL linearizability checking, Elle anomaly analysis, and delta-debugging trace minimization.
- **Room 2: Transparency Log**: An RFC 6962-compliant Merkle transparency log with in-browser Ed25519 proof verification, hashcash proof-of-work guestbook, and interactive cryptographic tamper detection.
- **Room 3: Chain Lab**: Proof-of-work blockchain mining in Web Workers, longest-chain reorgs, double-spend simulations, and a Sepolia Ethereum anchor contract.
- **Room 4: Needle Search**: Real-time hybrid search engine combining BM25, vector search (HNSW visual walk), and reciprocal rank fusion.
- **Room 5: Rate Limiter Arena**: High-performance Go microservice demonstrating fixed-window, sliding-window log, and token-bucket algorithms under simulated bursts.
- **Room 6: Engine Room & Chaos**: Real OpenTelemetry trace waterfalls, p50/p99 latency telemetry, multi-stage distroless Docker topologies, and an automated chaos controller.
- **Room 7: Under the Hood**: 19 hand-implemented systems primitives (ring buffers, LSM-trees, bloom filters, SIMD vector kernels, zero-copy parsers) mapped with true causal links.

---

## 2. The Two Guiding Rules

1. **Every claim has a receipt.**
   Every published latency, recall score, and throughput number directly links to a reproducible test harness, benchmark run in `bench/`, formal specification in `spec/`, or continuous integration artifact.
2. **Fun first, proof underneath.**
   Visitors play. The engineering is what they discover when they look closer.

---

## 3. Core Architectural Concept: One Core, Two Worlds

As detailed in [ADR-0001](docs/adr/0001-one-core-two-worlds.md), `crates/raft-core` is written as a pure state machine without clock reads, I/O, or background threads:
- **World A (In-Browser Simulation)**: Compiled to WebAssembly, driven by Crucible's deterministic jump-on-idle scheduler with seed-reproducible fault injection.
- **World B (Live Production)**: Running in containerized Linux environments wrapped by a native Tokio async I/O harness.

---

## 4. Repository Structure

```text
workbench/
├── crates/
│   ├── raft-core/        # Pure consensus state machine (zero I/O, deterministic)
│   ├── crucible-sim/     # Deterministic scheduler, network bus & fault injector
│   ├── checkers/         # WGL linearizability checker, Elle anomaly graph, delta-debugger
│   ├── merkle/           # RFC 6962 Merkle tree, inclusion proofs, consistency proofs
│   ├── gateway/          # Axum + Tokio edge routing & event stream gateway
│   └── raft-node/        # Production native runtime wrapper for raft-core
├── wasm/                 # wasm-bindgen bindings for browser execution
├── services/
│   ├── chaos/            # Go chaos controller (health-checks, rate-limited kill switch)
│   └── arena/            # Go rate-limiter microservice and benchmark loadgen
├── contracts/            # Solidity daily root anchor & FairPay escrow contracts
├── web/                  # Next.js web application (Paper Tape Hero, Classic Mode, Rooms)
├── spec/                 # Formal TLA+ specification and TLC model checking harness
├── docs/
│   └── adr/              # Architecture Decision Records
├── infra/                # Dockerfiles, Compose specs, and distroless deployment manifests
└── bench/                # Benchmark suites & proofs for all published performance claims
```

---

## 5. Headline Metrics & Receipts

| Claim | Verified Value | Receipt Link |
|---|---|---|
| P50 Read/Write Latency | `< 2.8 ms` | [`bench/raft_latency.rs`](bench/README.md#raft-latency) |
| Search Recall @ 10 | `97.4%` | [`bench/needle_recall.py`](bench/README.md#needle-recall) |
| Deterministic Sim Throughput | `> 45,000 ev/s` | [`bench/sim_throughput.rs`](bench/README.md#sim-throughput) |
| Merkle Proof Verification Time | `< 42 µs` | [`bench/merkle_verify.rs`](bench/README.md#merkle-verify) |
| Test Suite Coverage | `387 passing` | [GitHub CI Status](.github/workflows/ci.yml) |
| Token Bucket In-Memory Overhead | `16 bytes/user` | [`services/arena/limiter_test.go`](services/arena/) |
| Formal Spec Verification | `0 state violations` | [`spec/raft.tla`](spec/README.md) |
| Delta Debug Minimization | `5 ops from 10k` | [`crates/checkers/tests/delta_test.rs`](crates/checkers/) |

---

## 6. Quick Start

### Building Rust Crates & Running Unit Tests
```bash
cargo test --workspace
```

### Running the personal portfolio
```bash
cd web
npm install
npm run dev
```
Navigate to `http://localhost:3000` to browse the projects and events.
