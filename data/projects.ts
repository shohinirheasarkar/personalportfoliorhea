export type ProjectStatus = "completed" | "in-progress" | "archived";

export type ProjectCategory =
  | "machine-learning"
  | "research"
  | "data-visualization"
  | "scientific-computing"
  | "web-development";

export type ProjectSection =
  | "agents"
  | "health"
  | "satellite"
  | "neuroscience"
  | "science"
  | "personal";

export type ProjectLinkType = "demo" | "repo" | "paper" | "writeup" | "external";

export type ProjectLink = {
  label: string;
  href: string;
  type: ProjectLinkType;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  organization: string;
  period: string;
  description: string;
  longDescription: string;
  year: number;
  status: ProjectStatus;
  featured: boolean;
  section: ProjectSection;
  category: ProjectCategory;
  tags: string[];
  techStack: string[];
  links: ProjectLink[];
  highlights: string[];
  role: string;
};

export const projectSectionLabels: Record<ProjectSection, string> = {
  agents: "AI agents & safety",
  health: "Healthcare",
  satellite: "Satellite & geospatial",
  neuroscience: "Neuroscience & imaging",
  science: "Scientific computing & astronomy",
  personal: "Design & engineering",
};

export const projectSectionOrder: ProjectSection[] = [
  "agents",
  "health",
  "satellite",
  "neuroscience",
  "science",
  "personal",
];

export const projects: Project[] = [
  {
    slug: "honors-thesis",
    title: "When One Agent Says No",
    subtitle: "My honors thesis on peer pressure in groups of AI agents",
    organization: "University of Maryland · Honors thesis",
    period: "2026 — Present",
    description:
      "Five AI agents get a hard moral question and talk it over. When one of them disagrees, does it change anyone's mind, or does it give up?",
    longDescription:
      "I compare what each agent says alone, after talking, and after simply thinking again by itself. Then I look inside the model to see whether giving up looks any different from being convinced.",
    year: 2026,
    status: "in-progress",
    featured: true,
    section: "agents",
    category: "research",
    tags: ["AI Safety", "Interpretability", "AI agents", "Moral reasoning"],
    techStack: ["Python", "PyTorch", "Transformers"],
    links: [
      { label: "See it in action", href: "/#thesis", type: "demo" },
      {
        label: "Research plan",
        href: "https://github.com/shohinirheasarkar/AgentSwarmMorality",
        type: "repo",
      },
    ],
    highlights: [
      "In my first tests, the one who disagreed gave in 16 times out of 28",
      "One \"no\" lowered the chance of going along with the group from 79% to 64%",
      "An empty line like \"I have thought about this\" worked about as well as a real reason",
    ],
    role: "Researcher",
  },
  {
    slug: "verify-or-repair",
    title: "Should an Agent Check Its Notes or Fix Them?",
    subtitle: "Alice moved. The agent's notes still say Boston. Now what?",
    organization: "University of Maryland · Generative AI Agents",
    period: "Fall 2026",
    description:
      "AI agents keep notes so they don't have to look everything up again. When a fact changes, the agent can double-check it every time someone asks, or rewrite the note once.",
    longDescription:
      "A simulator replays the same changes and questions under different policies to see which one costs less. A group project with Amelia Harn and Arik Gershman for a graduate course, advised by Prof. Furong Huang.",
    year: 2026,
    status: "completed",
    featured: true,
    section: "agents",
    category: "research",
    tags: ["AI agents", "Memory", "Simulation"],
    techStack: ["Python", "SQLite"],
    links: [
      {
        label: "Code",
        href: "https://github.com/shohinirheasarkar/ShouldAgentsVerifyOrRepair",
        type: "repo",
      },
    ],
    highlights: [
      "Worked on the test scenarios, the scoring and the shared budget for repairs",
      "A simple rule that guesses how often a note will be needed cost 8 to 17% less than the standard rule, on simulated histories it hadn't seen",
    ],
    role: "Researcher",
  },
  {
    slug: "realtime-reasoning",
    title: "When Should an Agent Stop and Think?",
    subtitle: "Thinking longer helps, unless the traffic is moving",
    organization: "University of Maryland · Machine learning capstone",
    period: "Fall 2026",
    description:
      "An AI agent plays Freeway, a game about a chicken crossing a busy road. It can answer right away or take time to think, but the cars don't wait.",
    longDescription:
      "We measured how out of date an answer is by the time it arrives, and what that does to the score. With Pranav Panicker and Akash Wudali, advised by Prof. Tom Goldstein.",
    year: 2026,
    status: "completed",
    featured: false,
    section: "agents",
    category: "research",
    tags: ["AI agents", "Reasoning", "Real-time"],
    techStack: ["Python", "RealtimeGym"],
    links: [
      {
        label: "Code",
        href: "https://github.com/Nav1919/ReasoningEffortInDynamicEnvironments",
        type: "repo",
      },
    ],
    highlights: [
      "Built the pipeline that measures how stale each answer is, and ran the analysis",
      "With the game paused, thinking longer helped by about 13%",
      "Once the cars kept moving, always thinking longer scored 62% lower than always answering fast",
    ],
    role: "Researcher",
  },
  {
    slug: "gtps-patient-similarity",
    title: "Finding Patients Like You",
    subtitle: "To guess how one patient will do, look at the most similar ones",
    organization: "Tensor Lab, UCSF",
    period: "Summer 2026",
    description:
      "Greater trochanteric pain syndrome is a stubborn kind of hip pain. This model reads a patient's health record, estimates whether the pain will last, and finds the past patients who look most alike.",
    longDescription:
      "Adding what happened to similar patients beat the other methods we tried, and it gives doctors real cases to look at. The paper, with Nathan Robbins, was accepted at an IEEE BIBM 2026 workshop and is pending publication.",
    year: 2026,
    status: "completed",
    featured: false,
    section: "health",
    category: "machine-learning",
    tags: ["Healthcare", "Patient similarity", "Interpretability"],
    techStack: ["Python", "PyTorch"],
    links: [],
    highlights: [
      "Trained a neural network on records from 14,389 patients",
      "Beat autoencoder and metric-learning baselines at predicting whether pain would last",
      "Accepted at the IEEE BIBM 2026 workshop on precision diagnostics",
    ],
    role: "Research Fellow",
  },
  {
    slug: "satellite-clutter-height",
    title: "Satellite Gateway Placement using ML",
    subtitle:
      "Predicting local obstruction height from open geospatial data",
    organization: "Amazon Project Leo",
    period: "Sep 2024 – May 2025",
    description:
      "Machine learning models that predict how tall local obstacles are using open map and land data—helping improve radio planning for satellite ground stations compared with fixed land-use assumptions.",
    longDescription:
      "The project trains clear, interpretable regression models on laser-measured height labels and global remote-sensing features. LightGBM outperformed the standard ITU approach while staying efficient, with feature analysis and validation tests to support use worldwide.",
    year: 2024,
    status: "completed",
    featured: true,
    section: "satellite",
    category: "machine-learning",
    tags: [
      "Machine Learning",
      "Satellite",
      "Interpretability",
      "Geospatial",
      "LightGBM",
    ],
    techStack: ["Python", "scikit-learn", "NumPy", "Pandas", "SHAP"],
    links: [
      {
        label: "Project write-up",
        href: "https://drive.google.com/file/d/1SlRuOhTpmkgAvjNH19U4-5BH7kl2Yqed/view?usp=sharing",
        type: "writeup",
      },
      {
        label: "Paper (arXiv)",
        href: "https://arxiv.org/abs/2607.14127",
        type: "paper",
      },
    ],
    highlights: [
      "Built a LightGBM pipeline using land cover, terrain, population, temperature, and optical map features",
      "Reduced error by over 60% compared with the ITU-R P.452 baseline (1.79 m average error, R² = 0.765)",
      "Used SHAP analysis and validation tests to study interpretability and global deployment",
    ],
    role: "Machine Learning Technical Lead",
  },
  {
    slug: "leo-satellite-dashboard",
    title: "Project Leo Satellite Monitoring Dashboard",
    subtitle: "Machine learning and visualization for satellite monitoring",
    organization: "Amazon Project Leo",
    period: "Fall 2024",
    description:
      "Explores whether machine learning and interactive charts can help spot unusual satellite behavior and predict when parked satellites begin normal operations, using historical orbit records and engineered movement features.",
    longDescription:
      "The work compares several model types for parking-status prediction and anomaly detection, then presents results in a dashboard with confidence views, model comparisons, and orbit-behavior graphs.",
    year: 2024,
    status: "completed",
    featured: false,
    section: "satellite",
    category: "machine-learning",
    tags: ["Satellite", "Anomaly detection", "Dashboard", "Machine learning"],
    techStack: ["Python", "XGBoost", "PyTorch", "HDBSCAN", "Pandas"],
    links: [
      {
        label: "Presentation",
        href: "https://docs.google.com/presentation/d/1tKtJBIVN0h29yyzfFnK1NCUoe5qw7-ab/edit?usp=sharing",
        type: "external",
      },
      {
        label: "Slides (PDF)",
        href: "/research/amznfalldemo24.pdf",
        type: "paper",
      },
    ],
    highlights: [
      "Built pipelines to classify satellites as parked or operational from historical orbit data",
      "Compared gradient boosting, sequence models, transformers, and clustering methods",
      "Developed dashboard views for monitoring, confidence, orbit trends, and anomalies",
    ],
    role: "ML engineer & visualization developer",
  },
  {
    slug: "leo-airport-boundary",
    title: "Airport Boundary Generator",
    subtitle: "Automatic airport exclusion zones from satellite imagery",
    organization: "Amazon Project Leo",
    period: "Fall 2025",
    description:
      "Uses computer vision and map processing to draw airport exclusion-zone boundaries from coordinates, training a U-Net on satellite images and masks and exporting usable map polygon files.",
    longDescription:
      "The system addresses slow manual boundary drawing by segmenting airports from imagery, cleaning predicted masks, and converting them into georeferenced shapefiles—with strong overlap scores above 0.90 on held-out data.",
    year: 2025,
    status: "completed",
    featured: false,
    section: "satellite",
    category: "machine-learning",
    tags: ["Computer vision", "U-Net", "Geospatial", "Segmentation"],
    techStack: ["Python", "PyTorch", "OpenCV", "ArcGIS", "GeoPandas"],
    links: [
      {
        label: "Project deck",
        href: "https://www.canva.com/design/DAG6-lPOWlk/0AakfvzyyXHSIFPYcYYzZg/view?utm_content=DAG6-lPOWlk&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h6eea30775c#5",
        type: "external",
      },
    ],
    highlights: [
      "Built a U-Net pipeline to detect airport boundaries at the pixel level from satellite imagery",
      "Prepared training data using public airport masks, map metadata, and image crops across European airports",
      "Converted cleaned masks into shapefiles with filtering, contour cleanup, and polygon export",
    ],
    role: "ML engineer",
  },
  {
    slug: "dualstream-connectivity",
    title: "DualStream Functional Connectivity Inference",
    subtitle: "Directed connectivity from calcium imaging traces",
    organization: "University of Maryland · Losert Lab",
    period: "Spring 2026",
    description:
      "Studies whether calcium imaging traces can support directed neuron-to-neuron connectivity estimates without a long pipeline of segmentation, spike extraction, peak detection, and follow-up statistics.",
    longDescription:
      "The project uses a dual-timescale model: a shared encoder learns patterns in each neuron’s trace, then splits into a fast stream for neural communication and a slow stream for background or supporting-cell dynamics that may affect the estimate.",
    year: 2026,
    status: "in-progress",
    featured: false,
    section: "neuroscience",
    category: "research",
    tags: [
      "Neuroscience",
      "Calcium imaging",
      "Functional connectivity",
      "Deep learning",
    ],
    techStack: ["Python", "PyTorch", "NumPy", "pandas"],
    links: [
      {
        label: "Presentation",
        href: "https://docs.google.com/presentation/d/1sF1XRkH8Be5mYlKKSMWSRF_XD3WtmunAnLIlTEUdXvM/edit?usp=sharing",
        type: "external",
      },
      {
        label: "Slides (PDF)",
        href: "/research/losertpresospring.pdf",
        type: "paper",
      },
    ],
    highlights: [
      "Designed an end-to-end pipeline for trace preprocessing, time windows, baseline methods, and connectivity matrices",
      "Implemented a temporal encoder that separates fast neural and slow background representations",
      "Compared against correlation and Granger-style baselines; planning upgrades with newer sequence models",
    ],
    role: "Undergraduate researcher",
  },
  {
    slug: "arl-neuron-astrocyte",
    title: "Neuron–Astrocyte Communication & Functional Connectivity",
    subtitle: "Calcium trace analysis and connectivity methods",
    organization: "U.S. Army Research Laboratory",
    period: "Summer 2025",
    description:
      "Investigates neuron–astrocyte communication, improves pipelines for extracting meaningful activity from fluorescence traces, and applies connectivity methods to understand how neurons influence one another.",
    longDescription:
      "Work includes calcium trace processing, denoising, peak detection, and building connectivity approaches such as prediction matrices and experiments with time-based influence measures.",
    year: 2025,
    status: "completed",
    featured: false,
    section: "neuroscience",
    category: "scientific-computing",
    tags: [
      "Neuroscience",
      "Calcium imaging",
      "Functional connectivity",
      "Signal processing",
    ],
    techStack: ["Python", "NumPy", "SciPy", "CaImAn", "pandas"],
    links: [
      {
        label: "Poster (Drive)",
        href: "https://drive.google.com/file/d/1cN1lMOO4pTaimbgfs4h9XiOTUDOLnSNJ/view?usp=sharing",
        type: "external",
      },
      {
        label: "Poster (PDF)",
        href: "/research/arlposter.pdf",
        type: "paper",
      },
    ],
    highlights: [
      "Developed calcium trace workflows with denoising, deconvolution, and multiple peak-detection approaches",
      "Built connectivity methods to infer relationships between neurons, including regression-based matrices",
      "Experimented with time-based influence measures and higher-order coordination methods",
    ],
    role: "Research intern",
  },
  {
    slug: "uchicago-rl-telescope",
    title: "RL for Astronomical Observation Scheduling",
    subtitle: "Automating telescope pointing in simulation",
    organization: "University of Chicago Data Science Institute",
    period: "Summer 2023",
    description:
      "Explores how reinforcement learning can help schedule astronomical observations by choosing where a telescope should point based on science goals and changing sky conditions in an online simulation.",
    longDescription:
      "An agent learns to select pointing actions, receive rewards, and update its policy over time. Multiple algorithms and settings were tested across wavelength bands, with tuning to improve stable long-term learning.",
    year: 2023,
    status: "completed",
    featured: false,
    section: "science",
    category: "machine-learning",
    tags: [
      "Reinforcement learning",
      "Astronomy",
      "Simulation",
      "Policy optimization",
    ],
    techStack: ["Python", "RLlib", "NumPy", "matplotlib"],
    links: [
      {
        label: "DSI profile",
        href: "https://datascience.uchicago.edu/people/shohini-sarkar/",
        type: "external",
      },
    ],
    highlights: [
      "Developed agents to optimize observation scheduling using simulated sky conditions and rewards",
      "Tuned PPO-style settings to improve reward stability and long-term learning",
      "Built visualizations across wavelength bands to evaluate behavior and rare-event goals",
    ],
    role: "Research intern",
  },
  {
    slug: "lbnl-quantum-simulation",
    title: "Quantum Simulation for Chemistry & Materials",
    subtitle: "Molecular energies and materials on quantum simulators",
    organization: "Lawrence Berkeley National Laboratory",
    period: "Summer 2022",
    description:
      "Explores how quantum computer simulators can model molecules and materials by combining quantum and classical optimization, comparing optimizers and testing IBM quantum backends and simulators.",
    longDescription:
      "Work includes estimating molecular ground-state energies across atom distances, studying magnetization in doped materials, and applying readout error correction to compare ideal, noisy, and corrected outputs.",
    year: 2022,
    status: "completed",
    featured: false,
    section: "science",
    category: "scientific-computing",
    tags: ["Quantum computing", "Chemistry", "Materials", "Simulation"],
    techStack: ["Python", "Qiskit", "NumPy", "matplotlib"],
    links: [
      {
        label: "Presentation",
        href: "https://docs.google.com/presentation/d/1-Ydh__FEOTbwPcYafWYqDqKxTCEbKyL4QKaAtx8zknE/edit?slide=id.p2#slide=id.p2",
        type: "external",
      },
      {
        label: "Slides (PDF)",
        href: "/research/lbnlpreso.pdf",
        type: "paper",
      },
    ],
    highlights: [
      "Implemented chemistry simulations to estimate energy curves across atom distances",
      "Compared simulation backends and optimizers to improve convergence",
      "Modeled magnetization behavior and applied readout error mitigation on noisy hardware",
    ],
    role: "Research intern",
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    subtitle: "Personal site for research, projects, art, and writing",
    organization: "Personal",
    period: "2025 — Present",
    description:
      "A portfolio built with modern web tools, combining research, software projects, writing, and art with responsive layout, dark mode, and motion that respects reduced-motion preferences.",
    longDescription:
      "Uses the Next.js App Router, typed content modules, reusable UI components, and shared visual patterns so new sections can be added without major structural changes.",
    year: 2026,
    status: "in-progress",
    featured: false,
    section: "personal",
    category: "web-development",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
    ],
    links: [{ label: "Live site", href: "/", type: "demo" }],
    highlights: [
      "Structured content as typed data modules under /data",
      "Command palette, theme toggle, and portfolio chat",
      "Consistent glass, gradient, and motion styling across pages",
    ],
    role: "Designer & full-stack developer",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsByCategory(
  category: ProjectCategory,
): Project[] {
  return projects.filter((project) => project.category === category);
}

export function getProjectsBySection(section: ProjectSection): Project[] {
  return projects.filter((project) => project.section === section);
}
