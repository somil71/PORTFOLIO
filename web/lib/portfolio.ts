export const github = 'https://github.com/somil71';
export const linkedin = 'https://www.linkedin.com/in/somil-jha';
export const email = 'somilwork77@gmail.com';

export const categories = [
  'Web',
  'Backend',
  'Google',
  'Systems',
  'AI & research',
  'Blockchain',
  'Games',
] as const;
export type Category = (typeof categories)[number];

export interface Project {
  title: string;
  summary: string;
  categories: Category[];
  stack: string;
  repo?: string;
  study?: string;
  academic?: 'Major project' | 'Minor project';
}

export const selectedProjectTitles = [
  'Needle',
  'Tessera',
  'Crucible',
  'CancerFusion AI',
  'GenMol',
  'Company Brain',
  'OrderIt',
  'FairPay',
  'NIRMAAN',
  'IGNITE Techfest',
  'Momentum',
  'Echoes of the Forgotten',
];

export function projectSlug(project: Project): string {
  return (
    project.study ??
    project.title
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  );
}

export const projects: Project[] = [
  {
    title: 'Tessera',
    study: 'tessera',
    repo: 'Tessera',
    categories: ['Systems', 'AI & research'],
    stack: 'Rust, ONNX, GeoTIFF',
    summary:
      'Formerly Raster Compiler (PROJECT_M), Tessera plans how to run a vision model on a satellite image that is too large to fit in memory.',
  },
  {
    title: 'Crucible',
    study: 'crucible',
    repo: 'Crucible',
    categories: ['Systems', 'Backend'],
    stack: 'Rust, distributed systems',
    summary:
      'Replays the exact sequence of events behind a distributed software failure so developers can study what went wrong.',
  },
  {
    title: 'CancerFusion AI',
    study: 'cancerfusion',
    repo: 'ONCOLOGY-PLATFORM',
    academic: 'Major project',
    categories: ['AI & research', 'Web'],
    stack: 'Python, PyTorch, React',
    summary:
      'An oncology research prototype for studying how patient records and gene expression work together in survival analysis.',
  },
  {
    title: 'GenMol',
    study: 'genmol',
    repo: 'GenMol',
    academic: 'Minor project',
    categories: ['AI & research', 'Web'],
    stack: 'PyTorch, RDKit, React',
    summary:
      'A replication study that generates candidate molecular structures and checks whether the outputs are chemically valid and distinct.',
  },
  {
    title: 'Needle',
    study: 'needle',
    repo: 'NEEDLE',
    categories: ['Systems', 'Backend'],
    stack: 'Rust, Tree-sitter, Tauri',
    summary:
      'A local code search tool that helps developers find a function and follow its connections across an unfamiliar codebase.',
  },
  {
    title: 'IGNITE Techfest',
    study: 'ignite',
    repo: 'IGNITE',
    categories: ['Web', 'Backend', 'Google'],
    stack: 'React, MongoDB, Node.js, Firebase',
    summary:
      'A festival website where IILM students can discover competitions and register for events.',
  },
  {
    title: 'Echoes of the Forgotten',
    study: 'echoes',
    categories: ['Games'],
    stack: 'Unreal Engine, Blender',
    summary:
      'A game world in development, built from modular castle walls, courtyards, gates and weathered stonework.',
  },
  {
    title: 'Company Brain',
    repo: 'Company_brain',
    categories: ['Web', 'Backend', 'AI & research'],
    stack: 'MERN, MongoDB, Express, React, Node.js',
    summary:
      'A shared document library with permissions and a chatbot for finding answers across company knowledge.',
  },
  {
    title: 'FairPay',
    repo: 'FAIRPAY',
    categories: ['Blockchain', 'Web', 'Backend'],
    stack: 'Solidity, Hardhat, Next.js, Ethereum',
    summary:
      'A freelance escrow prototype that ties payments to agreed milestones and gives both parties a record of approvals.',
  },
  {
    title: 'NIRMAAN',
    repo: 'NIRMAAN',
    categories: ['Blockchain', 'Web'],
    stack: 'Blockchain analytics, transaction graphs',
    summary:
      'A Smart India Hackathon project that turns cryptocurrency transfers into a visual trail for investigators.',
  },
  {
    title: 'Mosaic',
    categories: ['Web', 'Google'],
    stack: 'React, Firebase Auth, Firestore',
    summary:
      'A cultural festival hub for discovering performances, booking tickets and managing attendee profiles.',
  },
  {
    title: 'OrderIt',
    repo: 'WSL_INTERNSHIP',
    categories: ['Web', 'Backend'],
    stack: 'MERN, MongoDB, Express, React, Node.js, Stripe',
    summary:
      'A WebStack Academy internship project covering restaurant discovery, menu browsing, a shopping cart and checkout.',
  },
  {
    title: 'Momentum',
    repo: 'momentum',
    categories: ['Web'],
    stack: 'React, Vite',
    summary:
      'An event guide bringing the festival schedule, competitions, rules and coordinator information into one place.',
  },
  {
    title: 'InoVault',
    repo: 'AI_VAULT',
    categories: ['Blockchain', 'Backend', 'AI & research'],
    stack: 'Next.js, FastAPI, MongoDB, Solidity',
    summary:
      'A digital safety project combining phishing checks, financial anomaly analysis and document verification.',
  },
  {
    title: 'Ride Booking',
    categories: ['Web', 'Backend', 'Google'],
    stack: 'Google Maps, Socket.IO',
    summary:
      'A real-time ride-booking prototype that pairs live trip updates with addresses and routes on a map.',
  },
  {
    title: 'Mr. Watt 2.0',
    repo: 'chatbot',
    categories: ['AI & research', 'Backend', 'Google'],
    stack: 'FastAPI, Redis, Gemini Vision',
    summary:
      'A support assistant for electricity billing questions in English, Hindi and Hinglish.',
  },
  {
    title: 'Innoveda',
    repo: 'INNOVEDA',
    categories: ['Web', 'Backend', 'AI & research'],
    stack: 'React, FastAPI, speech and translation APIs',
    summary:
      'A team-built rural healthcare prototype covering appointments, patient records and multilingual consultations.',
  },
  {
    title: 'Client Portfolio',
    repo: 'client_port',
    categories: ['Web', 'Google'],
    stack: 'React, TypeScript, Firebase, Framer Motion',
    summary:
      'A creative portfolio that brings a client’s projects, showreel and contact form into one responsive site.',
  },
  {
    title: 'The Feedback Engine',
    repo: 'GDG-NOIDA',
    categories: ['Backend'],
    stack: 'Express, TypeScript, Prisma, SQLite',
    summary:
      'A backend built for the GDG Noida challenge that lets organizers define their own forms and collect feedback.',
  },
  {
    title: 'VoiceDoc',
    categories: ['Web', 'AI & research'],
    stack: 'Next.js, ElevenLabs',
    summary:
      'A voice-interface prototype built for HackFest Ghaziabad that lets people describe symptoms in Hindi or English.',
  },
  {
    title: 'Proof-of-Capture',
    repo: 'PROOF-OF-CAPTURE',
    categories: ['Systems'],
    stack: 'Cryptography, media provenance',
    summary:
      'Seals photos and video at capture time so a recipient can check whether a file has changed.',
  },
  {
    title: 'IssueMatch AI',
    repo: 'ISSUE-MATCH',
    categories: ['Systems', 'Backend'],
    stack: 'Git, static analysis',
    summary:
      'Matches open-source contributors with issues and explains which parts of the code a change could affect.',
  },
  {
    title: 'GridWatch',
    repo: 'GRIDWATCH',
    categories: ['Web', 'Backend'],
    stack: 'Data aggregation, outage monitoring',
    summary:
      'Brings community reports and utility notices together to track electricity outages across North India.',
  },
  {
    title: 'Project Faraday',
    repo: 'Project-Faraday',
    categories: ['Systems', 'AI & research'],
    stack: 'Local language models, retrieval',
    summary:
      'A workbench for routing tasks between models while keeping the documents and computation on the local machine.',
  },
  {
    title: 'Zenith',
    repo: 'ZENITH',
    categories: ['Backend', 'Systems'],
    stack: 'Docker, self-hosting',
    summary:
      'Turns a spare machine into a place to build and run applications from a Git repository.',
  },
  {
    title: 'Cloud Visitor Counter',
    repo: 'visitor-counter-k8s-clou',
    categories: ['Backend'],
    stack: 'Flask, Redis, Docker, Kubernetes',
    summary:
      'A small web service used to study container deployment, autoscaling and failover.',
  },
  {
    title: 'Acuity-AI',
    repo: 'Acuity-AI',
    categories: ['Web', 'Backend'],
    stack: 'Patient portals, queue management',
    summary:
      'A patient portal and operations dashboard for following hospital queues and appointment flow.',
  },
  {
    title: 'NeuroSense AI',
    repo: 'NEUROSENSE',
    categories: ['AI & research'],
    stack: 'Python, machine learning',
    summary:
      'A research project exploring patterns in neurological data, including changes measured over time.',
  },
  {
    title: 'PhishGuard-AI',
    repo: 'PhishGuard-AI',
    categories: ['AI & research', 'Web'],
    stack: 'Python, FastAPI, React',
    summary:
      'Flags suspicious URLs and shows which features influenced the model’s assessment.',
  },
  {
    title: 'Job Search Assistant',
    categories: ['Backend', 'Google'],
    stack: 'FastAPI, Google Calendar, Redis, PostgreSQL',
    summary:
      'Organizes job discovery, replies, interview invitations and follow-ups in one workflow.',
  },
  {
    title: 'Campus Lab Equipment',
    repo: 'Campus-Lab-Equipment-Borrowing-System',
    categories: ['Systems'],
    stack: 'C++, object-oriented programming',
    summary:
      'An equipment borrowing system for tracking the relationship between students, items and loans.',
  },
  {
    title: 'AlgoTrader India',
    repo: 'algotrader',
    categories: ['Backend'],
    stack: 'Market data, paper trading',
    summary:
      'A market-monitoring project with simulated trades and a human approval step.',
  },
  {
    title: 'Listing Aggregator',
    repo: 'listing-aggregator',
    categories: ['Web', 'Backend'],
    stack: 'Data ingestion, analytics',
    summary:
      'Organizes real-estate listings from group messages into structured records for a dashboard.',
  },
  {
    title: 'Sentinel Auditor',
    repo: 'AGEIS_AST',
    categories: ['Systems'],
    stack: 'Semantic search, call graphs',
    summary:
      'Indexes a codebase locally to help developers explore relationships and review policy findings.',
  },
  {
    title: 'Doctor Appointment System',
    repo: 'SIH-PROJECT2',
    categories: ['Web', 'Backend'],
    stack: 'Full-stack web development',
    summary:
      'A booking application for finding practitioners by specialty and selecting an available appointment.',
  },
  {
    title: 'Shoe Storefront',
    repo: 'shoe-website',
    categories: ['Web'],
    stack: 'Frontend development',
    summary:
      'A footwear storefront exploring product presentation and shopping layouts.',
  },
  {
    title: 'Rock Paper Scissors',
    repo: 'rock-paper-scissors',
    categories: ['Games', 'Web'],
    stack: 'Browser game',
    summary:
      'A browser version of the hand game, built around player choices and round outcomes.',
  },
  {
    title: 'Currency Exchange',
    repo: 'currency-exchange',
    categories: ['Web'],
    stack: 'Frontend development',
    summary: 'A small web project for converting between currencies.',
  },
  {
    title: 'Crucible-Emu',
    repo: 'Crucible/tree/main/crates/crucible-emu',
    categories: ['Systems'],
    stack: 'Rust, x86-64',
    summary:
      'The CPU interpreter inside Crucible that steps through a program’s instructions in a controlled environment.',
  },
  {
    title: 'Student Welfare Portal',
    repo: 'DSW',
    categories: ['Web'],
    stack: 'Next.js, React',
    summary:
      'A campus portal bringing announcements, an event calendar and a directory of student clubs together.',
  },
  {
    title: 'DevPath',
    repo: 'DEVPATH',
    categories: ['Web'],
    stack: 'Frontend development',
    summary: 'A study tracker for organizing learning progress.',
  },
  {
    title: 'Institute for Digital Risk',
    repo: 'idr-website',
    categories: ['Web'],
    stack: 'HTML, CSS, JavaScript',
    summary:
      'An informational website for presenting the institute and its work.',
  },
  {
    title: 'AI Fact-Checker',
    repo: 'ai-fact-check-2',
    categories: ['Web', 'AI & research'],
    stack: 'Full-stack web development',
    summary: 'A web application for submitting claims for automated review.',
  },
  {
    title: 'AI Consistency Auditor',
    repo: 'AI-auditor',
    categories: ['AI & research', 'Backend'],
    stack: 'Rule-based auditing',
    summary:
      'Reviews data and model workflows for inconsistent behavior using a set of explicit rules.',
  },
  {
    title: 'Certificate Verification',
    repo: 'certificate_detection',
    categories: ['AI & research', 'Web'],
    stack: 'Flask, OCR, image analysis',
    summary:
      'Examines uploaded certificate images and PDFs for text discrepancies and signs of image edits.',
  },
  {
    title: 'Résumé Analyzer',
    repo: 'RESUME_ANALYSIS',
    categories: ['AI & research', 'Web'],
    stack: 'Python, language models',
    summary:
      'Compares the contents of a résumé with a job description and presents the findings in a report.',
  },
  {
    title: 'Attendance Tracker',
    repo: 'face-detection',
    categories: ['AI & research', 'Web'],
    stack: 'Next.js, OpenCV, Python',
    summary:
      'An attendance prototype exploring face recognition in a browser and a desktop application.',
  },
  {
    title: 'Digital Burnout Score',
    repo: 'digital-burnout-score-ai',
    categories: ['Web'],
    stack: 'JavaScript, dashboards',
    summary:
      'A self-reflection questionnaire with a dashboard and a history view.',
  },
  {
    title: 'Crypto Trading CLI',
    repo: 'trading_bot',
    categories: ['Blockchain', 'Backend'],
    stack: 'Python, REST, Binance testnet',
    summary:
      'A command-line project for placing different types of orders on the Binance futures test network.',
  },
  {
    title: 'AYUSH Registration',
    repo: 'Hacathon',
    categories: ['Web'],
    stack: 'HTML, CSS',
    summary: 'A registration page prototype built as a frontend exercise.',
  },
  {
    title: 'Amazon Storefront Study',
    repo: 'amazon-clone',
    categories: ['Web'],
    stack: 'Frontend development',
    summary: 'A layout study recreating elements of an online storefront.',
  },
  {
    title: 'YouTube Layout Study',
    repo: 'youtube-html-css',
    categories: ['Web'],
    stack: 'HTML, CSS',
    summary:
      'A frontend exercise in arranging a video library and its navigation.',
  },
  {
    title: 'Moksh Sanskar Foundation',
    repo: 'client1',
    categories: ['Web', 'Backend'],
    stack: 'Full-stack web development, Docker',
    summary:
      'A charitable foundation’s web platform for supporting families with funeral arrangements.',
  },
  {
    title: 'Build Space',
    repo: 'build-space',
    categories: ['Web'],
    stack: 'Next.js, React, Framer Motion',
    summary:
      'A project-based profile and challenge platform where builders can showcase work and visitors can post challenges.',
  },
  {
    title: 'Creative Portfolio for Sanya Jha',
    repo: 'port-5',
    categories: ['Web'],
    stack: 'Next.js',
    summary:
      'A client portfolio built around a creative professional’s project collection.',
  },
  {
    title: 'Task List',
    repo: 'todoss',
    categories: ['Web'],
    stack: 'Frontend development',
    summary: 'A small task-list application for keeping track of things to do.',
  },
  {
    title: 'Python Programming Lab',
    repo: 'PLAB',
    categories: ['Systems'],
    stack: 'Python',
    summary:
      'Course exercises exploring list operations, sorting and matrix manipulation.',
  },
  {
    title: 'Java Programming',
    repo: 'Java',
    categories: ['Systems'],
    stack: 'Java',
    summary: 'A collection of Java exercises and programming practice.',
  },
  {
    title: 'Algorithm Practice',
    repo: 'LEETCODE',
    categories: ['Systems'],
    stack: 'Algorithms, data structures',
    summary: 'A collection of solutions to programming problems.',
  },
];

interface Study {
  question: string;
  approach: string;
  artifact: string;
}

export const studies: Record<string, Study> = {
  needle: {
    question:
      'How do you find the right piece of code when you don’t know what its author called it?',
    approach:
      'Needle builds a searchable index on the developer’s machine. It splits source files along code boundaries, combines word matches with similarity search, and records relationships between functions.',
    artifact:
      'A desktop app and an MCP server give people and their development tools access to the same local index.',
  },
  ignite: {
    question:
      'How can a student choose a competition and register without piecing together scattered announcements?',
    approach:
      'The IGNITE site puts event categories and registration in the same place. A React frontend handles browsing while the backend connects student accounts, registrations and event data.',
    artifact:
      'The official platform for IILM University’s 2026 techfest combines a MongoDB and Node.js backend with Firebase services.',
  },
  echoes: {
    question:
      'How do you build a fortress that reads as one place, even when its rooms and walls are assembled from reusable pieces?',
    approach:
      'I model sections of masonry, gates, stairs and arches in Blender, assemble them into larger spaces, and review the approach roads and interiors in Unreal Engine.',
    artifact:
      'The sunlit library pictured here is a work-in-progress environment study. Other studies explore a barbican entrance, a courtyard and an archery ground.',
  },
  tessera: {
    question:
      'What happens when a single satellite scene is larger than the machine’s available memory?',
    approach:
      'Tessera estimates the memory that a vision model needs, divides work into manageable portions and plans when intermediate results should move to disk.',
    artifact:
      'The Rust tooling targets CPU inference on GeoTIFF imagery using ONNX models. The project includes comparisons between planned and reference runs.',
  },
  crucible: {
    question:
      'How can an engineer investigate a bug that only appears when several machines do things in a particular order?',
    approach:
      'Crucible controls time and message delivery inside a virtual test environment. Recording the seed lets a developer replay a failing run and narrow down the sequence that caused it.',
    artifact:
      'The project brings the simulator, replay tools and evidence for individual failures into one Rust workspace.',
  },
  cancerfusion: {
    question:
      'What can different types of research data tell us when they are studied together?',
    approach:
      'For our B.Tech major project at IILM University, we built a prototype that can accept clinical, RNA, pathology and radiology features. The completed survival studies examine the clinical and RNA inputs.',
    artifact:
      'The repository includes the research scope, evaluation reports and a React interface for exploring the prototype.',
  },
  genmol: {
    question:
      'Can we reproduce a published molecular generation method and independently evaluate what it creates?',
    approach:
      'For the minor project, we replicated a masked diffusion model and evaluated its generated structures for validity, uniqueness and novelty.',
    artifact:
      'The project connects the model to an API and a React interface. Its documentation covers the training and evaluation work alongside the application.',
  },
};
