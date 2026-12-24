import "./globals.css";
import "./visuals.css";

export const metadata = {
  title: "Abdullah Mansoor | Software Engineer",
  description: "Abdullah Mansoor’s portfolio of full-stack applications, applied AI projects and software engineering experience.",
  authors: [{ name: "Abdullah Mansoor" }],
  openGraph: {
    title: "Abdullah Mansoor | Software Engineer",
    description: "Software engineering projects, experience and education.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
