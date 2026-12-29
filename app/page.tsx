import type { Metadata } from "next";

import { MinimalHome } from "@/components/minimal/home";

export const metadata: Metadata = {
  title: { absolute: "Shohini Rhea Sarkar" },
  description:
    "Shohini Rhea Sarkar: computer science student at the University of Maryland working on ML engineering, AI safety and applied research.",
};

export default function HomePage() {
  return <MinimalHome />;
}
