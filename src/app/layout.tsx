import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";

export const metadata: Metadata = {
  title: "Saif Siddique | Software Engineer & Cloud Architect",
  description: "Portfolio of Saif Siddique — Software Engineering Intern specializing in Cloud-Native Architecture, AWS, DevOps, Full-Stack Development, and Distributed Systems.",
  keywords: ["Saif Siddique", "Software Engineer", "Cloud Architect", "AWS", "DevOps", "Full Stack Developer", "Portfolio"],
  authors: [{ name: "Saif Siddique" }],
  openGraph: {
    title: "Saif Siddique | Software Engineer & Cloud Architect",
    description: "Building scalable, distributed systems that power modern applications",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="mesh-bg min-h-screen">
        <ParticleBackground />
        <Navbar />
        <main className="relative z-10 pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
