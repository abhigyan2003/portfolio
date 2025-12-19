
"use client";
import React, { useState } from "react";
import Intro from "@/components/common/Intro";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Education from "@/components/home/Education";
import Experience from "@/components/home/Experience";
import Projects from "@/components/home/Projects";
import Skills from "@/components/home/Skills";
import Interests from "@/components/home/Interests";
import Contact from "@/components/home/Contact";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Home() {
    const [showContent, setShowContent] = useState(false);

    return (
        <main className="flex min-h-screen flex-col items-center justify-between relative bg-transparent overflow-hidden scroll-smooth">
            {!showContent && <Intro onComplete={() => setShowContent(true)} />}

            {showContent && (
                <>
                    <Navbar />
                    <Hero />
                    <About />
                    <Education />
                    <Experience />
                    <Projects />
                    <Skills />
                    <Interests />
                    <Contact />
                    <Footer />
                </>
            )}
        </main>
    );
}

