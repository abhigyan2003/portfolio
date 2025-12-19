"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import FilmReel from "../3d/FilmReel";



export default function Hero() {
    return (
        <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">

            {/* Cinematic Spotlight/Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-sheen-gold/10 to-transparent blur-3xl -z-10 opacity-60" />

            {/* 3D Film Reel Background with Soft Mask */}
            <div className="absolute inset-0 pointer-events-none [mask-image:radial-gradient(circle_at_center,black_40%,transparent_100%)] z-0">
                <FilmReel />
            </div>

            {/* Floating 3D Elements */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 5, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-10 md:left-1/4 w-32 h-32 bg-prime-blue/10 rounded-full blur-3xl mix-blend-screen -z-10"
            />
            <motion.div
                animate={{
                    y: [0, 30, 0],
                    rotate: [0, -10, 0]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/4 right-10 md:right-1/4 w-48 h-48 bg-action-red/10 rounded-full blur-3xl mix-blend-screen -z-10"
            />
            {/* Abstract Shape */}
            <motion.div
                animate={{
                    rotate: 360,
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-10 -right-10 w-[500px] h-[500px] border border-white/5 rounded-full opacity-20 hidden md:block pointer-events-none"
            />

            <div className="z-10 text-center px-4 max-w-5xl flex flex-col items-center relative">
                {/* 3D Depth on Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="flex flex-col items-center transform-gpu"
                >


                    <p className="text-sheen-gold uppercase tracking-[0.2em] text-sm md:text-base font-semibold mb-6">
                        The Portfolio of
                    </p>

                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-poster-white mb-6 uppercase drop-shadow-2xl font-serif whitespace-nowrap">
                        {portfolioData.personal.name}
                    </h1>

                    <div className="h-1 w-24 bg-action-red mx-auto mb-8 rounded-full shadow-[0_0_15px_rgba(230,57,70,0.8)]" />

                    <h2 className="text-lg md:text-2xl text-gray-400 font-light mb-8 tracking-wide">
                        AI Researcher, MLOps Engineer, and Web Developer.
                    </h2>

                    <div className="flex items-center gap-2 text-gray-500 font-mono text-xs uppercase tracking-widest mb-10">
                        <span className="w-2 h-2 rounded-full bg-action-red animate-pulse" />
                        Based in Sivasagar, Assam, India
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
                        <a
                            href="#projects"
                            className="group relative px-8 py-4 bg-transparent border border-sheen-gold/50 text-sheen-gold hover:bg-sheen-gold hover:text-black transition-all duration-300 uppercase tracking-widest text-sm font-bold"
                        >
                            <span className="absolute inset-0 w-full h-full bg-sheen-gold/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                            View Filmography
                        </a>

                        <a
                            href="#contact"
                            className="group relative px-8 py-4 bg-transparent border border-gray-700 text-gray-400 hover:border-action-red hover:text-action-red transition-all duration-300 uppercase tracking-widest text-sm font-bold"
                        >
                            Contact Me
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-50"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gray-500 to-transparent" />
            </motion.div>
        </section>
    );
}

