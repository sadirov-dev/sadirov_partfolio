import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/space-grotesk/index.css";
import "./globals.css";

export const metadata = {
  title: "Abdulloh Sadirov — Full-Stack Developer | AI Engineer",
  description:
    "Selected projects and engineering interests of Abdulloh Sadirov, spanning full-stack development, machine learning, deep learning and computer vision.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistMono.variable + " " + GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
