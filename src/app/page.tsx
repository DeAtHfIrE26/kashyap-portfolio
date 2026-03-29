"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Preloader from "@/components/core/Preloader";
import ProgressBar from "@/components/core/ProgressBar";
import Cursor from "@/components/core/Cursor";
import Navbar from "@/components/core/Navbar";
import Footer from "@/components/core/Footer";

const Hero = dynamic(() => import("@/components/sections/Hero"));
const Marquee = dynamic(() => import("@/components/sections/Marquee"));
const About = dynamic(() => import("@/components/sections/About"));
const Experience = dynamic(() => import("@/components/sections/Experience"));
const Skills = dynamic(() => import("@/components/sections/Skills"));
const Projects = dynamic(() => import("@/components/sections/Projects"));
const Research = dynamic(() => import("@/components/sections/Research"));
const Certifications = dynamic(() => import("@/components/sections/Certifications"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded ? <Preloader onComplete={() => setLoaded(true)} /> : null}
      {loaded ? (
        <>
          <ProgressBar />
          <Cursor />
          <Navbar />
          <main>
            <Hero />
            <Marquee />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Research />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </>
      ) : null}
    </>
  );
}
