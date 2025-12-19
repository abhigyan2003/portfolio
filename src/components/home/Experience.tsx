"use client";
import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Clapperboard, Calendar, Star, ExternalLink } from "lucide-react";

export default function Experience() {
    return (
        <section id="experience" className="min-h-screen py-10 relative bg-transparent overflow-hidden">

            {/* Centralized Backdrop for Readability - Fades to transparent at edges */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-transparent -z-10" />

            {/* Ambient Color Glows for Visual Appeal */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-prime-blue/5 rounded-full blur-[120px] pointer-events-none -z-10" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none -z-10" />

            {/* Grain Texture Overhead */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay" />

            {/* Floating Stars Parallax Simulation */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-white rounded-full opacity-20"
                    style={{
                        width: Math.random() * 2 + 1 + "px",
                        height: Math.random() * 2 + 1 + "px",
                        top: Math.random() * 100 + "%",
                        left: Math.random() * 100 + "%",
                    }}
                    animate={{
                        opacity: [0.2, 0.8, 0.2],
                        scale: [1, 1.5, 1]
                    }}
                    transition={{
                        duration: Math.random() * 3 + 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center md:text-left">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 inline-block"
                >
                    <p className="text-prime-blue font-mono tracking-widest text-xs uppercase mb-3 text-center md:text-left">
                        Timeline
                    </p>
                    <h2 className="text-5xl md:text-6xl font-black font-serif uppercase tracking-tighter text-white drop-shadow-[0_0_15px_rgba(0,168,225,0.5)]">
                        EXPERIENCE
                    </h2>
                </motion.div>

                <div className="relative border-l-2 border-white/10 ml-0 md:ml-12 space-y-10 pl-8 md:pl-12">
                    {portfolioData.experience.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="relative"
                        >
                            {/* Timeline Node - Planet */}
                            <div className="absolute -left-[41px] md:-left-[57px] top-0 flex flex-col items-center">
                                <div className="w-5 h-5 rounded-full bg-prime-blue border-4 border-black shadow-[0_0_20px_rgba(0,168,225,0.8)] z-10" />
                                <div className="h-full w-px bg-gradient-to-b from-prime-blue to-transparent" />
                            </div>

                            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-lg hover:border-prime-blue/50 transition-all duration-300 md:w-3/4 hover:bg-white/[0.07] relative overflow-hidden group">
                                {/* Cinematic light leak effect */}
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-prime-blue/10 rounded-full blur-3xl group-hover:bg-prime-blue/20 transition-colors" />

                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6 relative z-10">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white font-serif">{exp.role}</h3>
                                        <span className="text-prime-blue font-mono text-sm tracking-wider uppercase font-bold">{exp.company}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-400 text-xs font-mono border border-white/10 px-3 py-1 rounded-full bg-black/50">
                                        <Calendar size={12} />
                                        {exp.duration}
                                    </div>
                                </div>

                                <ul className="space-y-3 mb-6 relative z-10">
                                    {exp.description.map((desc, i) => (
                                        <li key={i} className="text-gray-300 text-sm leading-relaxed flex items-start gap-3">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-prime-blue transition-colors" />
                                            {desc}
                                        </li>
                                    ))}
                                </ul>

                                {exp.certificate && (
                                    <a href={exp.certificate} target="_blank" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-sheen-gold bg-sheen-gold/10 px-3 py-1 rounded-sm border border-sheen-gold/20 hover:bg-sheen-gold hover:text-black transition-colors">
                                        <ExternalLink size={12} /> Link
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

