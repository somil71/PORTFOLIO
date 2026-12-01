export interface Evidence {
  kind: string;
  title: string;
  summary: string;
  scope: string;
  file: string;
  source: string;
  decision: string;
  tradeoff: string;
  built: string[];
}

export const projectEvidence: Record<string, Evidence> = {
  needle: {
    kind: 'Captured search', title: 'The search engine finds its own ranking function.',
    summary: 'A real CLI query for “reciprocal rank fusion” returns reciprocal_rank_fusion from Needle’s Rust source. The local interface shows the same indexed function.',
    scope: 'Captured on 1 December 2026 using an existing index of 52 files and 462 chunks, with hash-projection vectors. This small capture demonstrates the workflow; its timing is not a general performance benchmark.',
    file: 'needle-fusion.txt', source: 'https://github.com/somil71/NEEDLE/blob/main/src/query/fusion.rs',
    decision: 'Combine ranked lists instead of comparing unrelated scores.',
    tradeoff: 'BM25 and vector distances have different scales. Reciprocal Rank Fusion combines their ranks. Search quality still depends on the representation; this captured index uses hash projection rather than a learned embedding model.',
    built: ['Rust indexing, parsing and hybrid search engine', 'Code relationships, desktop and browser interfaces', 'CLI and MCP access to the local index'],
  },
  zenith: {
    kind: 'Source inspection', title: 'Deployment is an explicit lifecycle.',
    summary: 'The Rust daemon declares deployment states and coordinates the route from source to a running container. The dashboard follows progress through REST and streamed logs.',
    scope: 'The artifact is a source extract, not a fresh Docker deployment recording. The source identifies health checking and blue-green swap as Phase 2 work; declared states alone do not establish zero-downtime operation.',
    file: 'zenith-state-machine.txt', source: 'https://github.com/somil71/ZENITH/blob/main/daemon/src/deploy.rs',
    decision: 'Keep deployment control in the daemon.',
    tradeoff: 'The dashboard stays separate from Docker orchestration. That provides a clear service boundary, while the current in-memory registry still needs persistence for durable recovery.',
    built: ['Rust/Axum daemon and container orchestration', 'Application detection, build and routing workflow', 'Next.js dashboard and deployment log integration'],
  },
  tessera: {
    kind: 'Output comparison', title: '1,183,744 saved scores. Zero differences.',
    summary: 'The tiled development-trial output was compared again with its saved unsplit reference. All FP32 values matched, and both CRS and transform were preserved.',
    scope: 'This check concerns numerical agreement of saved outputs. The real-Sentinel trial documents a preprocessing-domain mismatch and an automatic calibration peak above the requested cap. It establishes neither segmentation accuracy nor a frozen performance-protocol pass.',
    file: 'tessera-comparison.json', source: 'https://github.com/somil71/Tessera/blob/main/docs/real-sentinel-trial.md',
    decision: 'Plan around a memory budget and check against an unsplit reference.',
    tradeoff: 'Tiling and disk boundaries can reduce the working set, but boundaries, preprocessing and calibration must be checked separately. Correct scores and useful predictions are different questions.',
    built: ['Rust raster planning and execution tooling', 'ONNX/GeoTIFF integration and bounded preprocessing', 'Reference comparisons, resource accounting and evaluation reports'],
  },
  crucible: {
    kind: 'Executed core tests', title: '40 core tests passed in a fresh local run.',
    summary: 'The executed suite exercises virtual time, event ordering, trace hashes, identifiers and fault descriptions. The downloadable capture records the actual command and test output.',
    scope: 'Run on 1 December 2026. This is the crucible-core core_suite, not the entire workspace, an upstream vulnerability validation or proof that every simulated system is correct.',
    file: 'crucible-core-tests.txt', source: 'https://github.com/somil71/Crucible/blob/main/crates/crucible-core/tests/core_suite.rs',
    decision: 'Make scheduling conditions part of the recorded experiment.',
    tradeoff: 'Controlling time and delivery makes a failure inspectable. A model or emulator still has a defined boundary, so findings need evidence from the relevant testing tier.',
    built: ['Deterministic simulation and scheduling infrastructure', 'Fault descriptions, replay and failure-reduction tooling', 'Trace inspection and evidence handling'],
  },
  cancerfusion: {
    kind: 'Research scope record', title: 'A four-input prototype with scoped clinical/RNA evidence.',
    summary: 'The source report distinguishes reconstructed clinical/RNA survival studies from the pathology and radiology prototype. The interface brings those research inputs into a case workspace.',
    scope: 'The report is dated 19 November 2026. Four-input survival performance, calibrated confidence and prospective clinical validation are not established. The extract preserves that research boundary.',
    file: 'cancerfusion-scope.txt', source: 'https://github.com/somil71/ONCOLOGY-PLATFORM/blob/main/docs/FINAL_EVIDENCE_AND_SCOPE_2026-11-19.md',
    decision: 'Expose available inputs and evaluation scope in the interface.',
    tradeoff: 'The architecture can accept more modalities than the evaluated cohort supports. Keeping those states explicit prevents a technical prototype from implying a validated research result.',
    built: ['Model implementation and research evaluation workflows', 'Backend, feature handling and saved-case workflows', 'React research workspace and evidence presentation'],
  },
  genmol: {
    kind: 'Inference source', title: 'Start masked. Fill tokens. Check the structure.',
    summary: 'The inference code constructs masked token sequences and preserves scaffold tokens when supplied. This is a concrete entry point into the molecular generation implementation.',
    scope: 'This source capture is not a new training run or a claim about drug effectiveness. Model evaluation needs separate validity, uniqueness and novelty records.',
    file: 'genmol-inference.txt', source: 'https://github.com/somil71/GenMol/blob/main/ml-service/model/inference.py',
    decision: 'Separate model inference, chemical validation and the web gateway.',
    tradeoff: 'A plausible molecular string is not enough. The inference workflow produces candidates; validation and evaluation examine different properties before the interface presents them.',
    built: ['Masked diffusion model and inference implementation', 'Training, evaluation and molecular validation workflows', 'Python service, Express gateway and React interface'],
  },
};
