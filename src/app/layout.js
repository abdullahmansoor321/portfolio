import "./globals.css";
import "./responsive.css";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata = {
  title: {
    default: profile.name + " — " + profile.role,
    template: "%s · " + profile.name,
  },
  description:
    "Computer Systems Engineer in Karachi, building full-stack applications, backend services and applied AI systems. Explore my projects and experience.",
  authors: [{ name: profile.name }],
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Navbar work={projects.map(({ id, title }) => ({ id, title }))} />
        <main id="content">{children}</main>
        <Contact />
      </body>
    </html>
  );
}
