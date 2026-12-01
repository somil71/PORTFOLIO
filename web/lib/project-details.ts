interface ProjectDetail {
  contribution?: string;
  outcome?: string;
  introduction: string;
  context: string;
  flow: [string, string][];
  decisions: [string, string][];
  scope: string;
  resources: [string, string][];
}

export const projectDetails: Record<string, ProjectDetail> = {
  zenith: {
    contribution: 'Self-hosted deployment tooling across a Rust daemon, container workflow and web dashboard.',
    outcome: 'A deployment pipeline connecting Git or local source to a running Docker application, proxy route and public HTTPS URL.',
    introduction: 'Turning a spare machine into a deployment platform you control.',
    context: 'Zenith combines a Rust and Axum daemon with a Next.js dashboard. The daemon controls Docker builds and application containers, updates Caddy reverse-proxy routes, and provisions Cloudflare Quick Tunnels for public access.',
    flow: [
      ['Choose the source', 'Point the deployment at a Git repository or a local application directory.'],
      ['Build and start', 'Use an existing Dockerfile or detect the project type, build its image and start the application container.'],
      ['Route and publish', 'Update the Caddy route and expose the application through a public HTTPS tunnel while the dashboard follows deployment progress.'],
    ],
    decisions: [
      ['Separate the control plane from the interface', 'The Rust daemon owns orchestration. The dashboard communicates through a typed REST and WebSocket client, keeping deployment control independent of presentation.'],
      ['Make the lifecycle explicit', 'Queued, Building, Starting, Switching and Live states give the dashboard a concrete deployment lifecycle. Failures have their own state.'],
      ['Reuse container and proxy APIs', 'Docker supplies the build and runtime boundary. Caddy routes are updated through its admin API rather than being hard-coded into the frontend.'],
    ],
    scope: 'A self-hosted platform documented for a machine running Docker, with Caddy routing and Cloudflare Quick Tunnels. Running the complete system requires those host services. The portfolio banner illustrates the documented pipeline.',
    resources: [['Project overview and setup', 'README.md'], ['Architecture and deployment state machine', 'docs/ARCHITECTURE.md'], ['Deployment guide', 'docs/DEPLOYMENT.md']],
  },
  'company-brain': {
    contribution:
      'Full-stack document workflows, workspace access and retrieval integration.',
    outcome:
      'A searchable knowledge platform with source-aware responses and workspace history.',
    introduction:
      'Making company knowledge searchable without mixing one workspace’s data with another.',
    context:
      'Company Brain combines document ingestion, retrieval and a web workspace. The current repository describes the Knowledge Guardian implementation, with MongoDB as the system of record, Pinecone for vectors and Firebase for realtime observability.',
    flow: [
      [
        'Choose a workspace',
        'Authenticate, select an active workspace and apply its permissions before accessing documents.',
      ],
      [
        'Ingest the material',
        'Upload documents, prepare chunks and embeddings, and retain metadata for retrieval.',
      ],
      [
        'Ask with context',
        'Retrieve relevant material, display an answer with sources, and keep query history available to the workspace.',
      ],
    ],
    decisions: [
      [
        'Workspace isolation',
        'Workspace context travels through the API and vector metadata so the retrieval layer can enforce the same boundary as the document store.',
      ],
      [
        'Persistence with recovery',
        'The ingestion workflow coordinates document records and vector upserts, with rollback work when a later step fails.',
      ],
      [
        'Observability across services',
        'Request identifiers and Firebase event streams connect ingestion status, queries and audit records across the frontend and backend.',
      ],
    ],
    scope:
      'The runbook documents service configuration, authentication, encryption and deployment. Running the complete application requires the configured database, vector store and AI providers.',
    resources: [['Architecture & operations runbook', 'README.md']],
  },
  fairpay: {
    contribution:
      'Smart-contract workflow design, dashboard state and payment-ledger integration.',
    outcome:
      'An escrow prototype with a milestone-oriented interface and backend ledger.',
    introduction:
      'Following a freelance agreement from milestones to payment records.',
    context:
      'FairPay brings a milestone-based escrow workflow into a web dashboard. The work connects contract interactions with the application’s off-chain state and a PostgreSQL ledger.',
    flow: [
      [
        'Define the agreement',
        'Represent the work as milestones with agreed deliverables and payment conditions.',
      ],
      [
        'Follow delivery',
        'Show the milestone lifecycle and its approval state in the dashboard.',
      ],
      [
        'Reconcile the record',
        'Keep the interface and payment records aligned with contract and backend events.',
      ],
    ],
    decisions: [
      [
        'Preserve integer precision',
        'Strict BigInt bindings keep financial amounts in integer form across contract-related application code.',
      ],
      [
        'Make state visible',
        'The dashboard exposes the lifecycle of an agreement rather than leaving payment state inside a wallet interaction alone.',
      ],
      [
        'Handle unavailable services',
        'The repository describes offline fallback bound to React and Zustand, alongside the live ledger workflow.',
      ],
    ],
    scope:
      'A blockchain and full-stack engineering prototype. The repository includes setup for the database, frontend, backend and network credentials.',
    resources: [['Setup & application architecture', 'README.md']],
  },
  nirmaan: {
    contribution:
      'Hackathon project work on blockchain investigation and transaction visualization.',
    outcome:
      'An application for exploring the trail from a reported wallet address.',
    introduction:
      'Turning a suspect wallet address into a transaction trail an investigator can inspect.',
    context:
      'NIRMAAN, also called ChainTrace AI, was built around Smart India Hackathon problem statement SIH26183. It explores blockchain analytics for identifying exchanges connected to reported suspect cryptocurrency wallets.',
    flow: [
      [
        'Start with an address',
        'Use the reported suspect wallet as the entry point for an investigation.',
      ],
      [
        'Explore connected transfers',
        'Show relationships in a transaction graph so an investigator can follow the trail.',
      ],
      [
        'Review the findings',
        'Bring the investigation context and its supporting records into an interface for further review.',
      ],
    ],
    decisions: [
      [
        'A graph for relationships',
        'Transaction paths are easier to inspect as connected entities than as isolated rows of addresses.',
      ],
      [
        'Separate the visual canvas',
        'The project includes a standalone graph view alongside the wider application.',
      ],
      [
        'Ground the investigation',
        'Repository research documents explain the problem statement and the intended forensic workflow.',
      ],
    ],
    scope:
      'A hackathon project exploring an investigation workflow. The documentation describes its data integrations and test setup.',
    resources: [
      ['Research context', 'docs/RESEARCH.md'],
      ['Project setup', 'README.md'],
    ],
  },
  orderit: {
    contribution:
      'MERN stack internship work connecting React screens with backend APIs.',
    outcome:
      'A food-ordering workflow covering discovery, cart, checkout and order history.',
    introduction:
      'Connecting restaurant discovery, a shopping cart and order management.',
    context:
      'Built during the WebStack Academy internship, OrderIt is a MERN food-ordering application. It covers the customer journey from finding a restaurant to revisiting an order.',
    flow: [
      [
        'Discover a meal',
        'Browse restaurants and menus using search, dietary filters and sorting.',
      ],
      [
        'Build an order',
        'Keep selected dishes in a cart, apply available offers and continue to checkout.',
      ],
      [
        'Follow the order',
        'Store order details and expose order history through the authenticated account.',
      ],
    ],
    decisions: [
      [
        'Connect frontend and backend state',
        'React screens and Express APIs share the shopping, account and order workflows.',
      ],
      [
        'Integrate the surrounding services',
        'Cloudinary handles catalogue images, while Stripe and email services support checkout and notifications.',
      ],
      [
        'Keep AI features in their own workflows',
        'Dish descriptions and recipe generation use model APIs alongside the core ordering application.',
      ],
    ],
    scope:
      'An internship application with external service integrations. Its repository documents the credentials and local setup needed to run the complete flow.',
    resources: [['Features & service setup', 'README.md']],
  },
  momentum: {
    contribution:
      'Frontend development, event presentation and visitor navigation.',
    outcome:
      'A runnable festival site with event, schedule, team and rules views.',
    introduction: 'Giving a management festival a clear digital front door.',
    context:
      'The Momentum site presents IILM’s School of Management festival, held across 17–19 September 2026. It brings event discovery, a running schedule, rules and coordinator information into a single React application.',
    flow: [
      [
        'Find an event',
        'Browse the festival categories and open a competition’s details.',
      ],
      [
        'Read the requirements',
        'Check the event rules, venue and coordinator information before deciding to join.',
      ],
      [
        'Plan the visit',
        'Use the schedule and registration navigation to move from discovery to participation.',
      ],
    ],
    decisions: [
      [
        'Reusable event presentation',
        'Shared event layouts give competitions a consistent structure while preserving their own rules and content.',
      ],
      [
        'Motion with a purpose',
        'The festival’s visual identity uses animated typography and showcase sections to introduce the programme.',
      ],
      [
        'Navigation around visitor tasks',
        'Events, schedule, team and rules are exposed directly in the navigation.',
      ],
    ],
    scope:
      'The screenshot shows the runnable local frontend. The portfolio presents the website work separately from a claim about personally organizing every festival event.',
    resources: [],
  },
  'phishguard-ai': {
    introduction:
      'Explaining why a URL looks suspicious alongside the model’s assessment.',
    context:
      'PhishGuard connects a URL-analysis API with a React security interface. The project explores structural URL features, ensemble classification and explanation through SHAP.',
    flow: [
      [
        'Submit a URL',
        'Provide an address to the scanner’s analysis workflow.',
      ],
      [
        'Extract its features',
        'Evaluate structural and lexical indicators for the model input.',
      ],
      [
        'Inspect the explanation',
        'Show the assessment alongside the features that influenced it.',
      ],
    ],
    decisions: [
      [
        'Separate analysis from presentation',
        'A FastAPI backend owns the analysis workflow while the frontend presents scanner and triage views.',
      ],
      [
        'Make the assessment inspectable',
        'Feature-level explanations give the user more context than a label alone.',
      ],
      [
        'Document evaluation inputs',
        'The repository retains model and evaluation material so a reported result can be examined in context.',
      ],
    ],
    scope:
      'The captured screenshot shows the frontend with its backend disconnected. It demonstrates the interface, while live classification requires the configured model service.',
    resources: [['Project architecture & evaluation setup', 'README.md']],
  },
  'the-feedback-engine': {
    introduction:
      'Collecting structured feedback without hard-coding a form for every event.',
    context:
      'Built for the GDG Noida challenge, the Feedback Engine is an Express backend for custom feedback forms with ratings, NPS, text and file uploads.',
    flow: [
      [
        'Define the form',
        'Choose the fields that the feedback workflow needs.',
      ],
      [
        'Validate a submission',
        'Check incoming data against the form schema and handle attached files.',
      ],
      [
        'Store the response',
        'Persist submissions through Prisma and the configured database.',
      ],
    ],
    decisions: [
      [
        'Schema-driven validation',
        'Zod validates the payload against the dynamic form definition.',
      ],
      [
        'Control submission traffic',
        'Rate limiting protects the collection endpoints under bursts of requests.',
      ],
      [
        'Exercise the API boundary',
        'Jest and Supertest cover the request and response workflow.',
      ],
    ],
    scope:
      'A backend challenge project. The repository includes the database and test setup for running it locally.',
    resources: [['API setup & tests', 'README.md']],
  },
  cancerfusion: {
    contribution:
      'I built the model prototype, research evaluation workflows, backend and React case workspace independently.',
    outcome:
      'A React research interface and source-linked clinical/RNA survival studies.',
    introduction:
      'A research workspace for bringing different kinds of oncology data into one experiment.',
    context:
      'Developed independently for my B.Tech major project at IILM University under Dr. Gunjan Mittal Roy, CancerFusion connects model development with a usable research interface. The engineering problem includes validating feature inputs, keeping track of which data a case contains, and making saved comparisons reproducible.',
    flow: [
      [
        'Prepare a research case',
        'Load synthetic demonstration inputs or preprocessed features that match the checkpoint’s trained feature order.',
      ],
      [
        'Compare available inputs',
        'Select modalities and compare the all-supplied-input run with a masked-input run. Inspect the model’s pooling weights alongside the raw outputs.',
      ],
      [
        'Save the experiment',
        'Reopen the comparison and download a report that records its model and input provenance.',
      ],
    ],
    decisions: [
      [
        'A model with an input contract',
        'The PyTorch checkpoint accepts clinical, RNA, pathology and radiology feature arrays. Validating their shapes and ordering is part of the inference workflow.',
      ],
      [
        'Research state that persists',
        'The React workspace connects to a Python API. SQLite stores research cases and comparison records so the same run can be reopened.',
      ],
      [
        'Evidence tied to its experiment',
        'The completed quantitative survival studies use clinical and RNA inputs. The four-input architecture and its masking demonstrations have a separate, documented research scope.',
      ],
    ],
    scope:
      'The current evidence supports reporting the clinical/RNA survival experiments. The four-input checkpoint remains a research prototype. Its raw scores and pooling weights have no validated patient-care interpretation. Evaluation reports document the cohorts, uncertainty and remaining experimental gates.',
    resources: [
      [
        'Current evidence & research scope',
        'docs/FINAL_EVIDENCE_AND_SCOPE_2026-11-19.md',
      ],
      ['Model architecture', 'src/architecture.py'],
      ['Inference & feature validation', 'src/case_inference.py'],
      ['Research interface', 'web'],
    ],
  },
  genmol: {
    contribution:
      'I implemented the model replication, training and evaluation workflows, services and frontend independently.',
    outcome:
      'Training and evaluation records connected to an API and a molecule exploration interface.',
    introduction:
      'Rebuilding a molecular generation method, from the training loop to an application.',
    context:
      'My minor project replicates the masked diffusion approach described by Lee et al. The work spans representation, model training, chemical validation and the services needed to explore generated structures in a browser.',
    flow: [
      [
        'Represent the molecule',
        'Prepare molecular strings and tokenize them for the transformer denoiser.',
      ],
      [
        'Generate & validate',
        'Iteratively fill masked tokens, then evaluate generated structures with RDKit.',
      ],
      [
        'Explore the outputs',
        'Use the React interface to inspect molecules, generation history and evaluation results.',
      ],
    ],
    decisions: [
      [
        'Evaluate more than fluent text',
        'Molecular strings must parse into chemical structures. Validity, uniqueness and novelty each capture a different part of generation quality.',
      ],
      [
        'Separate inference from the web gateway',
        'An Express API connects the browser to a Python Flask model service. That boundary keeps model execution independent of the interface.',
      ],
      [
        'Keep experiment records',
        'Supabase stores molecules, feedback and training records. The repository documents the training and evaluation process alongside the application.',
      ],
    ],
    scope:
      'This is an academic replication and software project for candidate molecular generation. Its evaluation concerns generated structures and model behavior.',
    resources: [['Project architecture & setup', 'README.md']],
  },
  needle: {
    contribution:
      'Search engine, local indexing and integrations for developer tools.',
    outcome:
      'A Rust application with desktop and MCP entry points to the same code index.',
    introduction:
      'A way to explore unfamiliar code while keeping the index on your own machine.',
    context:
      'A developer rarely knows the exact function name they need on the first visit to a repository. Needle brings lexical search, similarity search and code relationships into a local tool that people and AI development assistants can use.',
    flow: [
      [
        'Read the code',
        'Tree-sitter splits source files into chunks that follow the structure of the language.',
      ],
      [
        'Search two ways',
        'BM25 word matches and HNSW similarity candidates are combined through reciprocal rank fusion.',
      ],
      [
        'Follow the connections',
        'Inspect code relationships through the desktop application or query the index from an MCP client.',
      ],
    ],
    decisions: [
      [
        'Code-aware boundaries',
        'Parsing source into meaningful chunks gives a search result more useful context than an arbitrary span of lines.',
      ],
      [
        'Local indexing',
        'The search index lives with the developer’s environment, making the tool useful for private repositories and offline work.',
      ],
      [
        'One index, multiple entry points',
        'The Rust engine supports a desktop workflow and an MCP interface for development assistants.',
      ],
    ],
    scope:
      'The repository contains the implementation, configuration and evaluation material. Search quality and latency depend on the indexed corpus and settings.',
    resources: [['Implementation & documentation', 'README.md']],
  },
  tessera: {
    contribution:
      'Rust execution planning, resource budgets and comparisons against reference runs.',
    outcome:
      'A command-line workflow with recorded plans and resource reports for large raster inference.',
    introduction:
      'Planning model inference around the memory the machine actually has.',
    context:
      'Large GeoTIFF images can exceed available RAM before a model has even created its intermediate activations. Tessera, formerly Raster Compiler, approaches this as an execution-planning problem for CPU-based ONNX vision models.',
    flow: [
      [
        'Inspect the workload',
        'Read the raster and model requirements, including the preprocessing contract for the input bands.',
      ],
      [
        'Plan within a budget',
        'Divide execution into manageable work and decide which intermediate results must move to disk.',
      ],
      [
        'Compare the result',
        'Check the planned run against reference outputs and examine recorded resource use.',
      ],
    ],
    decisions: [
      [
        'Memory as an input',
        'The planner works with an explicit resource budget instead of assuming the whole scene can be processed at once.',
      ],
      [
        'Disk as an execution trade-off',
        'Spilling an intermediate tensor can reduce memory pressure at the cost of extra storage traffic.',
      ],
      [
        'Reproducible comparison',
        'Run reports and reference comparisons connect execution choices with their effect on results and resource use.',
      ],
    ],
    scope:
      'The initial target is Windows x64 CPU inference with ONNX vision models and GeoTIFF imagery. The repository documents the supported workflows and model requirements.',
    resources: [
      ['Windows quick start', 'docs/windows-quickstart.md'],
      ['Band preprocessing', 'docs/preprocessing.md'],
    ],
  },
  crucible: {
    contribution:
      'Deterministic simulation, fault reproduction and failure inspection.',
    outcome:
      'Replay tooling and evidence bundles that make individual failures inspectable.',
    introduction:
      'Turning a distributed failure into a sequence an engineer can replay.',
    context:
      'An error that depends on a particular timeout, crash or message order is difficult to investigate in a live cluster. Crucible puts those events under the control of a deterministic virtual environment.',
    flow: [
      [
        'Choose a world',
        'Start the virtual system from a seed and a controlled event schedule.',
      ],
      [
        'Explore the failure',
        'Introduce changes in message delivery, timing and node availability.',
      ],
      [
        'Replay & reduce',
        'Reproduce the failure, narrow the fault schedule and retain the evidence needed to inspect it.',
      ],
    ],
    decisions: [
      [
        'Control the environment',
        'Virtual time and message delivery make scheduling behavior an explicit part of the experiment.',
      ],
      [
        'Make reproduction portable',
        'A recorded seed and schedule give developers a concrete starting point for a second investigation.',
      ],
      [
        'Keep evidence with the failure',
        'Replay tools and cryptographic evidence bundles make individual findings easier to examine independently.',
      ],
    ],
    scope:
      'The project includes multiple testing tiers, replay tooling and reports for individual failures. Their conditions and evidence are documented in the repository.',
    resources: [
      ['Architecture & testing tiers', 'README.md'],
      ['etcd-raft investigation', 'UPSTREAM_BUG_REPORT_ETCD_RAFT.md'],
    ],
  },
  ignite: {
    contribution:
      'Full-stack event discovery, registration and supporting service integration.',
    outcome: 'A student-facing platform for the IILM techfest programme.',
    introduction:
      'An event platform built around the student trying to find their next competition.',
    context:
      'A campus festival brings schedules, eligibility, categories and registrations together. The IGNITE platform gives those details a shared home and connects the public event experience with the data behind registrations.',
    flow: [
      [
        'Discover an event',
        'Browse competitions and read the information needed to decide which event to join.',
      ],
      [
        'Sign in & register',
        'Connect a student account with a selected event and its registration workflow.',
      ],
      [
        'Coordinate the festival',
        'Keep event information and registration data in the same application.',
      ],
    ],
    decisions: [
      [
        'Frontend and backend together',
        'React handles browsing while Node.js and MongoDB support the platform’s event and registration data.',
      ],
      [
        'Managed identity services',
        'Firebase services support account-related parts of the student experience.',
      ],
      [
        'Information before action',
        'The event presentation gives visitors context before asking them to register.',
      ],
    ],
    scope:
      'The platform was built for IILM University’s 2026 techfest. Its repository documents service configuration and local setup.',
    resources: [['Platform setup & services', 'README.md']],
  },
  echoes: {
    contribution:
      'Modular asset modeling, environment assembly and player-level review.',
    outcome:
      'Castle and interior environment studies developed in Blender and Unreal Engine.',
    introduction:
      'Building an explorable fortress from reusable pieces of architecture.',
    context:
      'Echoes of the Forgotten is a game world in development. The environment work moves between individual architectural pieces in Blender and the larger experience of moving through a place in Unreal Engine.',
    flow: [
      [
        'Model the kit',
        'Build walls, arches, gates, stairs and other reusable architectural pieces in Blender.',
      ],
      [
        'Assemble the place',
        'Combine those pieces into courtyards, entrances and larger fortress spaces.',
      ],
      [
        'Review the experience',
        'Inspect the approach, scale, lighting and visual continuity from player-level viewpoints.',
      ],
    ],
    decisions: [
      [
        'Reusable architecture',
        'A modular kit makes it possible to build a larger environment while revising shared pieces consistently.',
      ],
      [
        'Player-level review',
        'Approach roads and interiors are reviewed as spaces someone moves through, as well as from an overview.',
      ],
      [
        'Materials and weathering',
        'Stonework and surface studies help separate the character of the architecture from its underlying blockout.',
      ],
    ],
    scope:
      'The imagery shows environment studies in progress. The sunlit library is one study alongside a barbican entrance, courtyard and archery ground.',
    resources: [],
  },
};
