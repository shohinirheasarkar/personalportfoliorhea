/**
 * Content for the home page. Text inside **double asterisks** is a key
 * fact: it is set in bold and highlighted when its entry is opened.
 */

export type Experience = {
  id: string;
  org: string;
  role: string;
  place: string;
  dates: string;
  /** Always visible. Keep to one or two short lines. */
  bullets: string[];
  /** Shown when the entry is opened (hover, focus or tap). */
  details: string[];
};

export type ProjectTag =
  | "LLM agents"
  | "AI safety"
  | "Interpretability"
  | "Healthcare"
  | "Neuroscience"
  | "Geospatial"
  | "Computer vision"
  | "Reinforcement learning"
  | "Quantum";

export type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  /** Venue, course or lab, then the period. */
  context: string;
  period: string;
  status?: "Ongoing research" | "Published" | "Accepted";
  summary: string;
  results: string[];
  tags: ProjectTag[];
  links: ProjectLink[];
  figure:
    | { kind: "image"; src: string; alt: string; caption: string; width: number; height: number }
    | { kind: "drawn"; name: "thesis" | "gtps" | "telescope" | "vqe"; caption: string };
  wide?: boolean;
};

export const person = {
  name: "Shohini Rhea Sarkar",
  tagline:
    "Computer science student at the University of Maryland working on machine learning engineering, AI safety and applied research — most recently, how LLM agents reason, remember and change their minds.",
  email: "ssarkar6@terpmail.umd.edu",
  github: "https://github.com/shohinirheasarkar",
  linkedin: "",
  cv: "/resume.pdf",
  education: {
    school: "University of Maryland, College Park",
    degree: "B.S. Computer Science, Machine Learning track, Departmental Honors",
    gpa: "3.92",
    grad: "Expected May 2027",
  },
};

export const publications = [
  {
    id: "case",
    authors: "S. Sarkar et al.",
    title:
      "Explainable Geospatial AI for Satellite Ground Station Siting Using LiDAR-Derived Terrain Intelligence",
    venue: "IEEE International Conference on Automation Science and Engineering (CASE), 2026",
    note: "First author",
    href: "https://arxiv.org/abs/2607.14127",
  },
  {
    id: "bibm",
    authors: "S. Sarkar and N. Robbins",
    title:
      "Learning Patient Similarity for Personalized Outcome Estimation in Greater Trochanteric Pain Syndrome",
    venue: "IEEE BIBM Workshop on Representation Learning for Precision Diagnostics in Biomedicine (RLPD-Bio), 2026",
    note: "Accepted, pending publication",
    href: "",
  },
];

export const experiences: Experience[] = [
  {
    id: "aws",
    org: "Amazon Web Services",
    role: "Software Development Engineer Intern",
    place: "San Diego, CA",
    dates: "Jun – Aug 2026",
    bullets: [
      "Built an AI agent that turns support tickets into pull requests",
    ],
    details: [
      "The agent reads a ticket, works out the change and opens a pull request, saving an estimated **720 engineering hours a year**",
      "Built customer-facing APIs that surface data from downstream services, cutting the queue by **~15 tickets a month**",
    ],
  },
  {
    id: "tensor",
    org: "UCSF Tensor Lab for Computational Medicine",
    role: "Research Fellow",
    place: "Remote",
    dates: "Summer 2026",
    bullets: [
      "Patient-similarity model on health records from **14,389 patients**",
      "Paper accepted at an **IEEE BIBM 2026** workshop",
    ],
    details: [
      "Estimates whether greater trochanteric pain syndrome (a stubborn hip pain) will persist, and returns the most similar past patients as evidence a clinician can check",
      "Adding similar patients’ outcomes **beat autoencoder and metric-learning baselines**",
      "Presented a poster at the Tensor Lab Symposium",
    ],
  },
  {
    id: "arl",
    org: "Army Research Laboratory",
    role: "Computational Research Intern",
    place: "College Park, MD",
    dates: "Jun – Aug 2025",
    bullets: [
      "Turned **2 TB+** of two-photon video into neuronal spike arrays",
    ],
    details: [
      "Built the Python pipelines end to end: **segmentation**, **spike detection** and analysis-ready exports",
      "Wrote logistic-regression methods for **directed functional connectivity**, inferring which neurons influence one another",
      "Showed that **upstream processing choices** strongly change the connectivity estimates downstream",
    ],
  },
  {
    id: "leo",
    org: "UMD App Dev Club × Amazon Project Leo",
    role: "Machine Learning Technical Lead",
    place: "College Park, MD",
    dates: "Sep 2024 – May 2025",
    bullets: [
      "Led a **10-person** team predicting terrain clutter height at satellite ground stations",
      "Accuracy **44% → 76%**; first-author paper at **IEEE CASE 2026**",
    ],
    details: [
      "Promoted from ML Engineer to Technical Lead",
      "Interpretable gradient-boosted trees on open LiDAR-derived data cut error from **4.67 m to 1.79 m** against the rule-based ITU standard",
      "Validated the model on sites around the world",
    ],
  },
  {
    id: "uchicago",
    org: "UChicago Data Science Institute / Fermilab",
    role: "Data Science Research Intern",
    place: "Chicago, IL",
    dates: "Jun – Aug 2023",
    bullets: ["Built the **first RL-based telescope scheduling agent**"],
    details: [
      "The agent chooses where to point the telescope from science goals and changing sky conditions, to automate astronomical event detection",
      "Tested several algorithms across wavelength bands and tuned **PPO** for stable long-run reward",
    ],
  },
  {
    id: "lbnl",
    org: "Lawrence Berkeley National Laboratory",
    role: "Quantum Computing Research Intern",
    place: "Berkeley, CA",
    dates: "Jun – Aug 2022",
    bullets: ["Computed molecular ground-state energies with **VQE** in Qiskit"],
    details: [
      "Implemented the Variational Quantum Eigensolver with IBM’s **Qiskit** and ran it for each interatomic distance",
      "Compared results across **several quantum backends**",
    ],
  },
  {
    id: "sirota",
    org: "UCSF Sirota Lab, AI4ALL",
    role: "Research Assistant",
    place: "San Francisco, CA",
    dates: "2021",
    bullets: ["Helped build a classifier for DNA enhancer sequences"],
    details: [
      "Multi-class model sorting sequences into **strong**, **weak** or **no enhancer**",
      "My first research project, through AI4ALL",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "thesis",
    title: "Moral conformity in LLM agent swarms",
    context: "Departmental honors thesis, UMD",
    period: "2026 – present",
    status: "Ongoing research",
    summary:
      "Five LLM agents deliberate on a hard moral question. When one disagrees, do the others change their minds, or does the dissenter cave? I compare verdicts before and after deliberation, then look inside the model to see whether caving to peers is mechanistically different from being persuaded.",
    results: [
      "One dissent lowered conformity from **79% to 64%**; a dissent with a reason, to **53%**",
      "The lone dissenter gave in **16 of 28** times, held out 11 and won once",
      "An empty “I have thought about this” worked **about as well as a real reason**",
    ],
    tags: ["LLM agents", "AI safety", "Interpretability"],
    links: [
      { label: "Code", href: "https://github.com/shohinirheasarkar/AgentSwarmMorality" },
    ],
    figure: {
      kind: "drawn",
      name: "thesis",
      caption: "Pilot results: share of agents that went along with the group.",
    },
    wide: true,
  },
  {
    id: "think-earlier",
    title: "Think earlier, not longer: reasoning for real-time LLM agents",
    context: "ML capstone, advised by Prof. Tom Goldstein",
    period: "Fall 2026",
    summary:
      "An LLM agent plays Freeway while the cars keep moving. When it thinks turns out to matter more than how long.",
    results: [
      "Thinking longer helped **+13%** with the game paused but cost **−62%** once it moved",
      "Think Earlier crossed **11 of 12** games, against 2 of 12",
      "**98% fewer** crashes and tokens (0.5 vs 22.3 crashes)",
    ],
    tags: ["LLM agents", "Reinforcement learning"],
    links: [
      { label: "Code", href: "https://github.com/Nav1919/ReasoningEffortInDynamicEnvironments" },
    ],
    figure: {
      kind: "image",
      src: "/fig/think.webp",
      alt: "Bar charts comparing crossings, crashes and tokens for each reasoning policy",
      caption: "Fig. 5 of the report: Think Earlier against fixed-effort baselines.",
      width: 880,
      height: 485,
    },
  },
  {
    id: "verify-repair",
    title: "Should agents verify or repair their memory?",
    context: "Generative AI Agents (graduate), advised by Prof. Furong Huang",
    period: "Fall 2026",
    summary:
      "When a stored fact goes stale, an agent can re-check it on every read or rewrite it once. We simulate both on 10,000-memory workloads.",
    results: [
      "A rule that predicts how often a fact will be read was **7.9–16.6% cheaper** than the standard policy on every seed",
      "Even the best policy pays **27–46%** more than a hindsight oracle",
    ],
    tags: ["LLM agents"],
    links: [
      { label: "Code", href: "https://github.com/shohinirheasarkar/ShouldAgentsVerifyOrRepair" },
    ],
    figure: {
      kind: "image",
      src: "/fig/verify.webp",
      alt: "Diagram of the verify and repair loop over an agent's memory store",
      caption: "Fig. 1 of the report: the verify-or-repair decision.",
      width: 990,
      height: 340,
    },
  },
  {
    id: "case",
    title: "Explainable geospatial AI for satellite ground station siting",
    context: "IEEE CASE 2026, first author",
    period: "2024 – 2025",
    status: "Published",
    summary:
      "Predicts the height of clutter (buildings, trees) around candidate ground stations from open LiDAR-derived data, replacing fixed land-use assumptions.",
    results: [
      "LightGBM reached **1.79 m** mean error and **R² = 0.765**",
      "**Over 60% lower error** than the ITU-R P.452 baseline",
      "SHAP: canopy cover, land-cover type and spectral reflectance matter most",
    ],
    tags: ["Geospatial", "Interpretability"],
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2607.14127" },
      { label: "Demo video", href: "https://youtu.be/H3WRpq-XwWA" },
    ],
    figure: {
      kind: "image",
      src: "/fig/case.webp",
      alt: "Maps of the United States showing predicted clutter height",
      caption: "Fig. 9 of the paper: predicted clutter height across the US.",
      width: 1090,
      height: 425,
    },
  },
  {
    id: "gtps",
    title: "Patient similarity for greater trochanteric pain syndrome",
    context: "IEEE BIBM 2026 workshop, with Nathan Robbins",
    period: "Summer 2026",
    status: "Accepted",
    summary:
      "Estimates whether hip pain will persist from a health record, and retrieves the most similar past patients as evidence.",
    results: [
      "Trained on records from **14,389 patients**",
      "Similar-patient outcomes **beat autoencoder and metric-learning** baselines",
    ],
    tags: ["Healthcare"],
    links: [],
    figure: {
      kind: "drawn",
      name: "gtps",
      caption: "Schematic: a new patient and its nearest neighbours in the learned space.",
    },
  },
  {
    id: "dualstream",
    title: "DualStream: directed connectivity from calcium imaging",
    context: "UMD Losert Lab",
    period: "Spring 2026",
    status: "Ongoing research",
    summary:
      "Infers which neurons drive which straight from calcium traces, with a fast stream for neurons and a slow one for astrocyte dynamics.",
    results: [
      "End-to-end pipeline from raw traces to a **directed connectivity matrix**",
      "Benchmarked against **correlation and Granger-style** baselines",
    ],
    tags: ["Neuroscience"],
    links: [{ label: "Slides (PDF)", href: "/research/losertpresospring.pdf" }],
    figure: {
      kind: "image",
      src: "/fig/dualstream.webp",
      alt: "Pipeline: calcium traces into DualStream, split into fast and slow streams, then a connectivity matrix",
      caption: "From the lab presentation: the DualStream pipeline.",
      width: 750,
      height: 340,
    },
  },
  {
    id: "arl",
    title: "Neuron–astrocyte communication from fluorescence traces",
    context: "Army Research Laboratory",
    period: "Summer 2025",
    summary:
      "Denoising, peak detection and regression-based connectivity to study how neurons and astrocytes influence each other.",
    results: [
      "Processed **2 TB+** of two-photon imaging",
      "Processing choices upstream **changed the connectivity** found downstream",
    ],
    tags: ["Neuroscience"],
    links: [{ label: "Poster (PDF)", href: "/research/arlposter.pdf" }],
    figure: {
      kind: "image",
      src: "/fig/arl.webp",
      alt: "Poster panel linking experiments, analysis and computation",
      caption: "From the ARL poster.",
      width: 1030,
      height: 935,
    },
  },
  {
    id: "leo-dashboard",
    title: "Satellite behaviour classification for Project Leo",
    context: "UMD App Dev Club × Amazon",
    period: "Fall 2024",
    summary:
      "Classifies satellites as parked or operational from orbit history and flags unusual behaviour, with a monitoring dashboard.",
    results: [
      "State-transition classifiers reached **97% accuracy**",
      "Compared boosting, sequence models, transformers and clustering",
    ],
    tags: ["Geospatial"],
    links: [{ label: "Slides (PDF)", href: "/research/amznfalldemo24.pdf" }],
    figure: {
      kind: "image",
      src: "/fig/leo.webp",
      alt: "Chart of a satellite's altitude over time, coloured by predicted state",
      caption: "From the demo: altitude classification for one satellite.",
      width: 1097,
      height: 580,
    },
  },
  {
    id: "airport",
    title: "Airport boundary segmentation from satellite imagery",
    context: "UMD App Dev Club × Amazon",
    period: "Fall 2025",
    summary:
      "A U-Net segments airports pixel by pixel from coordinates alone and exports map-ready shapefiles, since bounding boxes miss their irregular shapes.",
    results: [
      "**Above 0.90 IoU** on held-out airports",
      "**Under 5 minutes** per airport, from latitude and longitude",
    ],
    tags: ["Computer vision", "Geospatial"],
    links: [
      { label: "Slides", href: "https://www.canva.com/design/DAG6-lPOWlk/0AakfvzyyXHSIFPYcYYzZg/view" },
    ],
    figure: {
      kind: "image",
      src: "/fig/airport.webp",
      alt: "Satellite image of an airport next to its ground-truth mask",
      caption: "From the demo: an input image and its ground-truth mask.",
      width: 1013,
      height: 513,
    },
  },
  {
    id: "telescope",
    title: "Reinforcement learning for telescope scheduling",
    context: "UChicago Data Science Institute / Fermilab",
    period: "Summer 2023",
    summary:
      "An agent learns where to point a telescope next, trading science goals against changing sky conditions.",
    results: [
      "Built the **first RL-based** telescope scheduling agent",
      "Tuned PPO-style settings for **stable long-run reward**",
    ],
    tags: ["Reinforcement learning"],
    links: [
      { label: "Profile", href: "https://datascience.uchicago.edu/people/shohini-sarkar/" },
    ],
    figure: {
      kind: "drawn",
      name: "telescope",
      caption: "Schematic: one night of pointings chosen by the agent.",
    },
  },
  {
    id: "vqe",
    title: "Molecular energies with the variational quantum eigensolver",
    context: "Lawrence Berkeley National Laboratory",
    period: "Summer 2022",
    summary:
      "A quantum computer scores a trial wavefunction and a classical optimizer improves it, once per interatomic distance.",
    results: ["Implemented in **Qiskit** and run on **several backends**"],
    tags: ["Quantum"],
    links: [{ label: "Slides (PDF)", href: "/research/lbnlpreso.pdf" }],
    figure: {
      kind: "drawn",
      name: "vqe",
      caption: "Schematic: the VQE loop and the energy curve it traces.",
    },
  },
];

export const projectTags: ProjectTag[] = [
  "LLM agents",
  "AI safety",
  "Interpretability",
  "Healthcare",
  "Neuroscience",
  "Geospatial",
  "Computer vision",
  "Reinforcement learning",
  "Quantum",
];

export const honors = [
  {
    title: "Dean’s List",
    org: "University of Maryland",
    date: "Fall 2024 – Present",
    text: "Earned Dean’s List recognition every semester of undergraduate study for sustained academic excellence.",
  },
  {
    title: "Computer Science Departmental Honors Program",
    org: "University of Maryland",
    date: "Current",
    text: "Selected to participate in the departmental honors program, pursuing independent honors thesis research on moral decision-making in AI systems.",
  },
  {
    title: "U.S. Presidential Scholars Program Candidate",
    org: "U.S. Department of Education",
    date: "March 2024",
    text: "Selected as a candidate for one of the nation’s highest honors for graduating high school seniors, recognizing exceptional academic achievement.",
  },
  {
    title: "First Place, Alameda County Science and Engineering Fair",
    org: "",
    date: "2023",
    text: "Awarded first place for research on reinforcement learning-based insulin pump optimization, subsequently presented at the 2023 IEEE MIT Undergraduate Research Technology Conference.",
  },
  {
    title: "SAT Perfect Score (1600/1600)",
    org: "College Board",
    date: "November 2023",
    text: "Achieved a perfect score on the SAT, demonstrating exceptional mathematical and verbal proficiency.",
  },
];

export const leadership = [
  {
    title: "UMD App Dev Club",
    role: "Technical Advisory Board",
    text: "Connects student consulting teams with companies such as Amazon, Booz Allen Hamilton, MITRE and Children’s National Hospital.",
  },
  {
    title: "Alpha Omega Epsilon",
    role: "Professional Chair",
    text: "Runs resume reviews and interview prep, and hosts events with recruiters from Uber, Amazon, Accenture and EY.",
  },
  {
    title: "Maryland AI Safety Initiative",
    role: "Fellow",
    text: "Weekly reading group and AI safety projects on understanding AI systems.",
  },
];

export const skills = {
  Languages: "Python, Java, SQL, C/C++, Rust, OCaml",
  "Machine learning": "PyTorch, TensorFlow, scikit-learn, NumPy, Pandas, Qiskit",
};
