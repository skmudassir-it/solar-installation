import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Our Projects",
  description: "Explore SunVault's portfolio — residential, commercial, and utility-scale solar installations across America.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
