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
  /** Course, venue or lab. */
  context: string;
  period: string;
  status?: "Ongoing research" | "Published" | "Accepted";
  /** One or two plain sentences: what it is and why it matters. */
  summary: string;
  /** Headline numbers, set large. */
  stats?: { value: string; label: string }[];
  /** One extra line when there is no good number. */
  note?: string;
  tags: ProjectTag[];
  links: ProjectLink[];
  figure:
    | { kind: "image"; src: string; alt: string; caption: string; width: number; height: number }
    | { kind: "drawn"; name: "thesis" | "gtps" | "telescope" | "vqe"; caption: string };
  wide?: boolean;
};

export const person = {
  name: "Shohini Rhea Sarkar",
  greeting: "Hi, I’m Rhea!",
  tagline:
    "I’m a Computer Science student at the University of Maryland interested in ML engineering, AI safety, and applied AI research (specifically in neuroscience). Most recently, I have worked on projects exploring morality in agent swarms, optimal memory updates for long-running agents, and how LLMs should reason in dynamic environments.",
  email: "ssarkar6@terpmail.umd.edu",
  github: "https://github.com/shohinirheasarkar",
  linkedin: "https://www.linkedin.com/in/shohini-rhea-sarkar-a080641b3/",
  education: {
    school: "University of Maryland, College Park",
    parts: ["B.S. Computer Science, Machine Learning track", "CS Departmental Honors", "GPA 3.92"],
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
    bullets: ["Built an AI agent that turns support tickets into pull requests"],
    details: [
      "Saved an estimated **720 engineering hours a year**",
      "Built customer-facing APIs that cut the ticket queue by **~15 tickets a month**",
    ],
  },
  {
    id: "tensor",
    org: "UCSF Tensor Lab",
    role: "Research Fellow",
    place: "Remote",
    dates: "Summer 2026",
    bullets: ["Patient-similarity model on **14,389** patients’ records"],
    details: [
      "Predicted whether hip pain would last, and showed doctors the most similar past patients as evidence",
      "**Beat autoencoder and metric-learning** baselines",
      "Paper accepted at an **IEEE BIBM 2026** workshop; poster at the Tensor Lab Symposium",
    ],
  },
  {
    id: "arl",
    org: "Army Research Laboratory",
    role: "Computational Research Intern",
    place: "College Park, MD",
    dates: "Jun – Aug 2025",
    bullets: ["Turned **2 TB+** of brain-imaging video into neuron spike data"],
    details: [
      "Built the pipelines for **neuron segmentation** and **spike detection**",
      "Wrote methods to infer **which neurons influence which**",
      "Showed that early processing choices **change the connectivity** you find",
    ],
  },
  {
    id: "leo",
    org: "UMD App Dev Club × Amazon Project Leo",
    role: "ML Technical Lead",
    place: "College Park, MD",
    dates: "Sep 2024 – May 2025",
    bullets: ["Led a **10-person** team; accuracy **44% → 76%**"],
    details: [
      "Predicted how tall buildings and trees are around satellite ground stations",
      "Cut error from **4.67 m to 1.79 m** against the ITU standard",
      "Became my first-author paper at **IEEE CASE 2026**",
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
      "The agent decided where the telescope should point next to catch astronomical events",
    ],
  },
  {
    id: "lbnl",
    org: "Lawrence Berkeley National Laboratory",
    role: "Quantum Computing Research Intern",
    place: "Berkeley, CA",
    dates: "Jun – Aug 2022",
    bullets: ["Computed molecular energies on quantum computers with **Qiskit**"],
    details: ["Ran the variational quantum eigensolver (**VQE**) on **several quantum backends**"],
  },
  {
    id: "sirota",
    org: "UCSF Sirota Lab, AI4ALL",
    role: "Research Assistant",
    place: "San Francisco, CA",
    dates: "2021",
    bullets: ["Helped build a classifier for DNA enhancer sequences"],
    details: ["My first research project"],
  },
];

export const projects: Project[] = [
  {
    id: "thesis",
    title: "Peer pressure in AI agent groups",
    context: "CS Departmental Honors thesis",
    period: "2026 – present",
    status: "Ongoing research",
    summary:
      "Five AI agents debate a moral question. When one disagrees, does the group change its mind, or does the holdout give in? I’m also looking inside the model to see whether giving in looks different from being convinced.",
    stats: [
      { value: "79% → 53%", label: "conformity, with no dissent vs one reasoned dissent" },
      { value: "16 of 28", label: "times the lone holdout gave in" },
    ],
    note: "An empty “I have thought about this” worked about as well as a real reason.",
    tags: ["LLM agents", "AI safety", "Interpretability"],
    links: [{ label: "Code", href: "https://github.com/shohinirheasarkar/AgentSwarmMorality" }],
    figure: { kind: "drawn", name: "thesis", caption: "Pilot results" },
    wide: true,
  },
  {
    id: "think-earlier",
    title: "When should a real-time AI agent think?",
    context: "ML capstone, Prof. Tom Goldstein",
    period: "Fall 2026",
    summary:
      "An AI agent plays Freeway, where the cars keep moving while it thinks. Thinking longer backfired; thinking at the right moment worked.",
    stats: [
      { value: "11 of 12", label: "games crossed safely, vs 2 of 12" },
      { value: "98%", label: "fewer crashes and tokens" },
    ],
    tags: ["LLM agents", "Reinforcement learning"],
    links: [{ label: "Code", href: "https://github.com/Nav1919/ReasoningEffortInDynamicEnvironments" }],
    figure: {
      kind: "image",
      src: "/fig/think.webp",
      alt: "Bar charts: games crossed and crashes per game for each reasoning strategy",
      caption: "From our report",
      width: 880,
      height: 485,
    },
  },
  {
    id: "verify-repair",
    title: "Keeping an AI agent’s memory up to date",
    context: "Graduate course, Prof. Furong Huang",
    period: "Fall 2026",
    summary:
      "When a fact an agent saved goes out of date, should it double-check every time, or fix the note once? We built a simulator to compare strategies.",
    stats: [
      { value: "7.9–16.6%", label: "cheaper with a rule that predicts which facts get used" },
    ],
    tags: ["LLM agents"],
    links: [{ label: "Code", href: "https://github.com/shohinirheasarkar/ShouldAgentsVerifyOrRepair" }],
    figure: {
      kind: "image",
      src: "/fig/verify.webp",
      alt: "Diagram: an agent either re-checks a stale memory or repairs it",
      caption: "From our report",
      width: 990,
      height: 340,
    },
  },
  {
    id: "case",
    title: "Choosing sites for satellite ground stations",
    context: "IEEE CASE 2026, first author",
    period: "2024 – 2025",
    status: "Published",
    summary:
      "Predicts how tall the buildings and trees around a site are from open map data, so engineers know what might block the signal.",
    stats: [
      { value: "60%+", label: "less error than the ITU standard" },
      { value: "1.79 m", label: "average error" },
    ],
    tags: ["Geospatial", "Interpretability"],
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2607.14127" },
      { label: "Demo", href: "https://youtu.be/H3WRpq-XwWA" },
    ],
    figure: {
      kind: "image",
      src: "/fig/case.webp",
      alt: "Maps of the United States: measured and predicted clutter height",
      caption: "From the paper",
      width: 1090,
      height: 425,
    },
  },
  {
    id: "gtps",
    title: "Predicting hip pain from similar patients",
    context: "IEEE BIBM 2026 workshop, with Nathan Robbins",
    period: "Summer 2026",
    status: "Accepted",
    summary:
      "Predicts whether a patient’s hip pain will last, and shows the most similar past patients so doctors can see why.",
    stats: [{ value: "14,389", label: "patients’ records" }],
    note: "Beat autoencoder and metric-learning baselines.",
    tags: ["Healthcare"],
    links: [],
    figure: { kind: "drawn", name: "gtps", caption: "Schematic" },
  },
  {
    id: "dualstream",
    title: "Which neurons talk to which?",
    context: "UMD Losert Lab",
    period: "Spring 2026",
    status: "Ongoing research",
    summary:
      "Reads brain-imaging recordings directly and estimates which neurons influence each other, separating fast neuron signals from slow support-cell signals.",
    tags: ["Neuroscience"],
    links: [{ label: "Slides", href: "/research/losertpresospring.pdf" }],
    figure: {
      kind: "image",
      src: "/fig/dualstream.webp",
      alt: "Pipeline: calcium traces split into fast and slow streams, then a connectivity matrix",
      caption: "From the lab presentation",
      width: 750,
      height: 340,
    },
  },
  {
    id: "arl",
    title: "Neurons and astrocytes in brain imaging",
    context: "Army Research Laboratory",
    period: "Summer 2025",
    summary:
      "Cleaned up brain-imaging data and measured how neurons and their support cells (astrocytes) affect each other.",
    stats: [{ value: "2 TB+", label: "of imaging processed" }],
    tags: ["Neuroscience"],
    links: [{ label: "Poster", href: "/research/arlposter.pdf" }],
    figure: {
      kind: "image",
      src: "/fig/arl.webp",
      alt: "Poster panel linking experiments, analysis and computation",
      caption: "From the poster",
      width: 1030,
      height: 935,
    },
  },
  {
    id: "leo-dashboard",
    title: "Telling when a satellite starts working",
    context: "UMD App Dev Club × Amazon",
    period: "Fall 2024",
    summary: "Classifies whether a satellite is still parked or in normal operation from its orbit history.",
    stats: [{ value: "97%", label: "accuracy" }],
    tags: ["Geospatial"],
    links: [{ label: "Slides", href: "/research/amznfalldemo24.pdf" }],
    figure: {
      kind: "image",
      src: "/fig/leo.webp",
      alt: "A satellite's altitude over time, coloured parked or station-keeping",
      caption: "From the demo",
      width: 1097,
      height: 580,
    },
  },
  {
    id: "airport",
    title: "Outlining airports from satellite images",
    context: "UMD App Dev Club × Amazon",
    period: "Fall 2025",
    summary: "Draws an airport’s exact boundary from just its coordinates, instead of a rough box.",
    stats: [
      { value: "0.90+", label: "overlap with the true boundary (IoU)" },
      { value: "< 5 min", label: "per airport" },
    ],
    tags: ["Computer vision", "Geospatial"],
    links: [{ label: "Slides", href: "https://www.canva.com/design/DAG6-lPOWlk/0AakfvzyyXHSIFPYcYYzZg/view" }],
    figure: {
      kind: "image",
      src: "/fig/airport.webp",
      alt: "Satellite image of an airport next to its boundary mask",
      caption: "From the demo",
      width: 1013,
      height: 513,
    },
  },
  {
    id: "telescope",
    title: "Teaching a telescope where to look",
    context: "UChicago DSI / Fermilab",
    period: "Summer 2023",
    summary:
      "A reinforcement-learning agent picks the telescope’s next target based on science goals and the changing sky.",
    note: "Built the first RL-based telescope scheduling agent.",
    tags: ["Reinforcement learning"],
    links: [{ label: "Profile", href: "https://datascience.uchicago.edu/people/shohini-sarkar/" }],
    figure: { kind: "drawn", name: "telescope", caption: "Schematic" },
  },
  {
    id: "vqe",
    title: "Simulating molecules on quantum computers",
    context: "Lawrence Berkeley National Laboratory",
    period: "Summer 2022",
    summary:
      "Used the variational quantum eigensolver in Qiskit to find molecules’ lowest energies, and compared results across quantum hardware.",
    tags: ["Quantum"],
    links: [{ label: "Slides", href: "/research/lbnlpreso.pdf" }],
    figure: { kind: "drawn", name: "vqe", caption: "Schematic" },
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
    title: "Computer Science Departmental Honors Program",
    org: "University of Maryland",
    date: "Current",
    text: "In the Computer Science Departmental Honors Program, pursuing independent honors thesis research on moral decision-making in AI systems.",
  },
  {
    title: "SAT Perfect Score (1600/1600)",
    org: "College Board",
    date: "November 2023",
    text: "Achieved a perfect score on the SAT, demonstrating exceptional mathematical and verbal proficiency.",
  },
  {
    title: "U.S. Presidential Scholars Program Candidate",
    org: "U.S. Department of Education",
    date: "March 2024",
    text: "Selected as a candidate for one of the nation’s highest honors for graduating high school seniors, recognizing exceptional academic achievement.",
  },
  {
    title: "Dean’s List",
    org: "University of Maryland",
    date: "Fall 2024 – Present",
    text: "Earned Dean’s List recognition every semester of undergraduate study.",
  },
];

export const leadership = [
  {
    title: "UMD App Dev Club",
    role: "Technical Advisory Board",
    text: "Connected student consulting teams with companies such as Amazon, MITRE and Children’s National Hospital, and advised teams on their projects. Also ML Technical Lead on the Amazon Project Leo consulting project.",
  },
  {
    title: "Alpha Omega Epsilon",
    role: "Professional Chair",
    text: "Ran resume reviews and interview prep, and hosted events with recruiters from Uber, Amazon, Accenture and EY.",
  },
  {
    title: "Maryland AI Safety Initiative",
    role: "Fellow",
    text: "Helped run the weekly reading group and worked on AI safety projects.",
  },
];

export const skills = {
  Languages: "Python, Java, SQL, C/C++, Rust, OCaml",
  "Machine learning": "PyTorch, TensorFlow, scikit-learn, NumPy, Pandas, Qiskit",
};
