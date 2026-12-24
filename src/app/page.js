import PortfolioUI from "@/components/PortfolioUI";
import { profile, roles, education } from "@/data/profile";
import { projects } from "@/data/portfolio";

export default function Home() {
  return <PortfolioUI profile={profile} roles={roles} education={education} projects={projects} />;
}
