export type SuggestedQuestion = {
  id: string;
  question: string;
  placeholderAnswer: string;
};

export const suggestedQuestions: SuggestedQuestion[] = [
  {
    id: "thesis",
    question: "What is Rhea's thesis about?",
    placeholderAnswer:
      "Peer pressure, but for AI. When one agent disagrees with its group, does it change anyone's mind or just give up? In her first tests it gave in 16 times out of 28. There's a cartoon of it on the home page.",
  },
  {
    id: "projects",
    question: "What projects has Rhea worked on?",
    placeholderAnswer:
      "Lately, AI agents: her honors thesis, when agents should check or fix their notes, and when they should stop and think. Before that: predicting hip pain at UCSF, satellite ML (clutter-height modeling, Leo monitoring, airport segmentation), neuroscience (DualStream connectivity, ARL calcium imaging), quantum simulation at LBNL, RL telescope scheduling at UChicago. Details are on the Projects page.",
  },
  {
    id: "dualstream",
    question: "What is DualStream?",
    placeholderAnswer:
      "DualStream Functional Connectivity Inference (UMD, Spring 2026) uses dual-timescale GRU encoders on calcium imaging traces to infer directed neuron-to-neuron connectivity—see the Projects and Research pages for slides and details.",
  },
  {
    id: "ml-experience",
    question: "What ML experience does Rhea have?",
    placeholderAnswer:
      "Software engineering at AWS, research at UCSF, the Army Research Laboratory, Fermilab and Berkeley Lab, and two first-author papers. Skills and roles are summarized on the Resume page and throughout Research.",
  },
  {
    id: "contact",
    question: "How can I contact Rhea?",
    placeholderAnswer:
      "Use the Reach out section in the footer for email, GitHub, and LinkedIn — or open the command palette (⌘K) and jump to Connect links.",
  },
];
