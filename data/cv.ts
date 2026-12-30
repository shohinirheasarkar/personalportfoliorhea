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
  /** Drawn explainer figure; see components/minimal/drawn-figures.tsx. */
  figure: { name: FigureName; alt: string };
  wide?: boolean;
};

export type FigureName =
  | "thesis"
  | "think"
  | "memory"
  | "ground"
  | "gtps"
  | "dualstream"
  | "arl"
  | "satellite"
  | "airport"
  | "telescope"
  | "vqe";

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
    note: "Accepted, presented in Dec 2026",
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
      "Worked on an AI agent that reads customer support tickets and writes the code fix for engineers to review",
      "Estimated to save **720 engineering hours a year**",
    ],
    details: [
      "Also built tools that let customers look up their own data, so they stopped needing to file tickets for it: **~15 fewer tickets a month**",
    ],
  },
  {
    id: "tensor",
    org: "UCSF Tensor Lab",
    role: "Research Fellow",
    place: "Remote",
    dates: "Summer 2026",
    bullets: [
      "Built an AI model that predicts whether a patient’s hip pain will go away, trained on **14,389 patients**",
      "Each prediction shows doctors the most similar past patients, so they can see why",
    ],
    details: [
      "**More accurate** than two standard methods (autoencoder and metric-learning baselines)",
      "Paper accepted at **IEEE BIBM 2026**; poster at the Tensor Lab Symposium",
    ],
  },
  {
    id: "arl",
    org: "Army Research Laboratory",
    role: "Computational Research Intern",
    place: "College Park, MD",
    dates: "Jun – Aug 2025",
    bullets: [
      "Built software that turns raw microscope videos of brain cells into data scientists can study (**2 TB+** processed)",
      "Showed that small early processing choices can **change which brain cells look connected**",
    ],
    details: [
      "That second finding matters for anyone using this kind of data: the answer can depend on the pipeline, not just the brain",
      "Wrote the methods that estimate **which neurons influence which**",
    ],
  },
  {
    id: "leo",
    org: "UMD App Dev Club × Amazon Project Leo",
    role: "ML Technical Lead",
    place: "College Park, MD",
    dates: "Sep 2024 – May 2025",
    bullets: [
      "Led a **10-person** student team on a project for Amazon’s satellite internet program",
      "Our model nearly doubled accuracy (**44% → 76%**) and became my first-author **IEEE CASE 2026** paper",
    ],
    details: [
      "The model predicts how tall the trees and buildings around a satellite ground station are, which decides whether the signal gets blocked",
      "Average error fell from **4.67 m to 1.79 m** compared with the industry-standard method",
      "Promoted from ML Engineer to Technical Lead",
    ],
  },
  {
    id: "uchicago",
    org: "UChicago Data Science Institute / Fermilab",
    role: "Data Science Research Intern",
    place: "Chicago, IL",
    dates: "Jun – Aug 2023",
    bullets: [
      "Built an **AI agent** that decides on its own where the telescope should look next",
      "Goal: catch short-lived events in the sky without a person planning every observation",
    ],
    details: [
      "The agent learns by trial and error (reinforcement learning); I tested several versions and tuned them to stay reliable over long runs",
    ],
  },
  {
    id: "lbnl",
    org: "Lawrence Berkeley National Laboratory",
    role: "Quantum Computing Research Intern",
    place: "Berkeley, CA",
    dates: "Jun – Aug 2022",
    bullets: [
      "Calculated the energy of molecules on quantum computers using IBM’s Qiskit",
      "Tested and compared **several quantum computer backends** to see how their results differed",
    ],
    details: [
      "Used the variational quantum eigensolver (VQE), which splits the work between a quantum computer and a regular one",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "thesis",
    title: "Do AI agents cave to peer pressure?",
    context: "CS Departmental Honors thesis",
    period: "2026 – present",
    status: "Ongoing research",
    summary:
      "Five AI agents discuss a hard moral question. When one disagrees, does it change the others’ minds, or does it give in? I also look inside the agent to see whether giving in and being convinced look different in the internals of the LLM.",
    stats: [
      { value: "16 of 28", label: "times the agent who disagreed gave in to the group" },
      { value: "79% → 53%", label: "of agents went along with the group when all agreed, vs when one disagreed and explained why" },
    ],
    note: "Surprise: a dissenter who gave an empty reason (“I have thought about this”) swayed the group almost as much as one with a real argument, so agents may react to the look of a reason, not its content.",
    tags: ["LLM agents", "AI safety", "Interpretability"],
    links: [],
    figure: { name: "thesis", alt: "Five AI agents: four say yes, one says no; afterwards the one who said no switches to yes" },
    wide: true,
  },
  {
    id: "think-earlier",
    title: "When should an AI stop and think?",
    context: "ML capstone, Prof. Tom Goldstein",
    period: "Fall 2026",
    summary:
      "An AI plays a road-crossing game where the cars keep moving while it thinks. Giving it a bigger thinking budget at every step (think longer) made it too slow, so it got hit. Using a mathematical forecaster to warn the model about a hazard and begin reasoning earlier (think earlier) had the answer ready in time.",
    stats: [
      { value: "11 of 12", label: "games won by thinking ahead, vs 2 of 12 by thinking longer" },
      { value: "98%", label: "fewer crashes, using 98% fewer reasoning tokens" },
    ],
    tags: ["LLM agents", "Reinforcement learning"],
    links: [
      { label: "Paper", href: "/papers/think-earlier-not-longer.pdf" },
      { label: "Code", href: "https://github.com/Nav1919/ReasoningEffortInDynamicEnvironments" },
    ],
    figure: { name: "think", alt: "Two timelines: thinking long gets hit by a car, thinking early crosses safely" },
  },
  {
    id: "verify-repair",
    title: "Keeping an AI assistant’s memory up to date",
    context: "Graduate course, Prof. Furong Huang",
    period: "Fall 2026",
    summary:
      "AI assistants remember facts, like where you live. When something changes, should the assistant double-check every fact you’ve told it, or rewrite its summary note once? We built a simulator to find the cheapest choice.",
    stats: [
      { value: "Up to 17%", label: "less work, by using an algorithm to determine which facts will be asked about again" },
    ],
    tags: ["LLM agents"],
    links: [
      { label: "Paper", href: "/papers/verify-or-repair-memory.pdf" },
      { label: "Code", href: "https://github.com/shohinirheasarkar/ShouldAgentsVerifyOrRepair" },
    ],
    figure: { name: "memory", alt: "A memory note says Boston, the fact changes to Seattle; check every time or fix the note once" },
  },
  {
    id: "case",
    title: "Finding clear spots for satellite ground stations",
    context: "IEEE CASE 2026, first author",
    period: "2024 – 2025",
    status: "Published",
    summary:
      "A ground station needs a clear view of the sky. Our model predicts how tall nearby clutter like trees and buildings is from open-source geographical data, so planners only have to scope out the best candidates.",
    stats: [
      { value: "60%+", label: "smaller error than the industry-standard method" },
      { value: "1.79 m", label: "typical error in predicted height" },
    ],
    tags: ["Geospatial", "Interpretability"],
    links: [
      { label: "Paper", href: "https://arxiv.org/abs/2607.14127" },
      { label: "Demo", href: "https://youtu.be/H3WRpq-XwWA" },
    ],
    figure: { name: "ground", alt: "A satellite dish whose signal is blocked by a tall tree; the model predicts the tree's height" },
  },
  {
    id: "gtps",
    title: "Predicting hip pain (GTPS) from similar patients",
    context: "IEEE BIBM 2026 workshop, with Nathan Robbins",
    period: "Summer 2026",
    status: "Accepted",
    summary:
      "For a common, stubborn kind of hip pain (GTPS), our model predicts whether it will last and shows doctors the most similar past patients, so every prediction comes with real cases behind it.",
    stats: [
      { value: "14,389", label: "patient records the model learned from" },
    ],
    note: "More accurate than two standard methods.",
    tags: ["Healthcare"],
    links: [],
    figure: { name: "gtps", alt: "A new patient linked to three similar past patients, leading to a prediction" },
  },
  {
    id: "dualstream",
    title: "Which brain cells talk to each other?",
    context: "UMD Losert Lab",
    period: "Spring 2026",
    status: "Ongoing research",
    summary:
      "Brain cells flash when they’re active. From videos of those flashes, our model works out which cells are influencing which, and filters out slow signals from helper cells that can muddy the picture.",
    tags: ["Neuroscience"],
    links: [{ label: "Slides", href: "/research/losertpresospring.pdf" }],
    figure: { name: "dualstream", alt: "Neurons with arrows showing who influences whom, and a helper cell with a slow signal" },
  },
  {
    id: "arl",
    title: "Turning brain videos into data",
    context: "Army Research Laboratory",
    period: "Summer 2025",
    summary:
      "Built the pipeline from raw microscope video to a map of how brain cells influence each other, then showed how much early choices in that pipeline change the final map.",
    stats: [{ value: "2 TB+", label: "of microscope video processed" }],
    tags: ["Neuroscience"],
    links: [{ label: "Poster", href: "/research/arlposter.pdf" }],
    figure: { name: "arl", alt: "Three steps: microscope video, activity of each cell, map of influences" },
  },
  {
    id: "leo-dashboard",
    title: "Figuring out when a satellite changes state",
    context: "UMD App Dev Club × Amazon",
    period: "Fall 2024",
    summary:
      "New satellites wait in a low “parking” orbit, then climb to start station keeping. Our model reads a satellite’s height over time and tells which stage it’s in.",
    stats: [{ value: "97%", label: "accuracy at telling parked from station keeping" }],
    tags: ["Geospatial"],
    links: [{ label: "Slides", href: "/research/amznfalldemo24.pdf" }],
    figure: { name: "satellite", alt: "Satellite height over time: low and flat while parked, then climbing to its working orbit" },
  },
  {
    id: "airport",
    title: "Outlining airports from satellite photos",
    context: "UMD App Dev Club × Amazon",
    period: "Fall 2025",
    summary:
      "Given only an airport’s location, our model traces its exact outline from satellite photos. A simple box would also cover the farms and houses around it.",
    stats: [
      { value: "90%+", label: "match with the true outline" },
      { value: "< 5 min", label: "per airport, instead of tracing by hand" },
    ],
    tags: ["Computer vision", "Geospatial"],
    links: [{ label: "Slides", href: "https://www.canva.com/design/DAG6-lPOWlk/0AakfvzyyXHSIFPYcYYzZg/view" }],
    figure: { name: "airport", alt: "An airport with a loose dashed box around it and a tight traced outline" },
  },
  {
    id: "telescope",
    title: "Teaching a telescope where to look next",
    context: "UChicago DSI / Fermilab",
    period: "Summer 2023",
    summary:
      "A telescope can look at only one patch of sky at a time. I built an AI that learns, by trial and error, which target to look at next as the night goes on.",
    tags: ["Reinforcement learning"],
    links: [],
    figure: { name: "telescope", alt: "A telescope under the night sky, with numbered targets in the order the AI chose" },
  },
  {
    id: "vqe",
    title: "Calculating molecules on quantum computers",
    context: "Lawrence Berkeley National Laboratory",
    period: "Summer 2022",
    summary:
      "A molecule’s lowest-energy shape tells chemists how it behaves. I ran this calculation with a quantum computer and a regular computer taking turns, and compared several quantum machines.",
    tags: ["Quantum"],
    links: [{ label: "Slides", href: "/research/lbnlpreso.pdf" }],
    figure: { name: "vqe", alt: "A quantum computer and a regular computer taking turns, finding the lowest point of an energy curve" },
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
    text: "Ran resume reviews and interview prep, and hosted events with recruiters from Deloitte, Accenture and E&Y.",
  },
  {
    title: "Maryland AI Safety Initiative",
    role: "Fellow",
    text: "Discussed readings on AI safety, contributed to strategies for AI harm reduction, and began developing my honors thesis on morality in agent swarms.",
  },
];

export const skills = {
  Languages: "Python, Java, SQL, C/C++, Rust, OCaml",
  "Machine learning": "PyTorch, TensorFlow, scikit-learn, NumPy, Pandas, Qiskit",
};
