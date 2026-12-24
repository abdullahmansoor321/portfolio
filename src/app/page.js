import PortfolioUI from "@/components/PortfolioUI";
import { profile, roles, education, summary, groups } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Home() {
  return <PortfolioUI profile={profile} roles={roles} education={education} projects={projects} summary={summary} groups={groups} />;
}
