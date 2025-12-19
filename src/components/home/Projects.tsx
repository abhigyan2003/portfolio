"use client";
import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Github, Play } from "lucide-react";

export default function Projects() {
    return (
        <section id="projects" className="min-h-screen py-10 bg-transparent text-white relative overflow-hidden">

            {/* Background Texture - Film Grain */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

            <div className="w-screen px-6 md:px-20 relative z-10 left-1/2 -translate-x-1/2">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 text-center"
                >
                    <p className="text-gray-500 font-mono text-sm tracking-widest uppercase mb-4 animate-pulse">
                        Selected Filmography & Codebases
                    </p>
                    <h2 className="text-5xl md:text-8xl font-bold font-serif uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 drop-shadow-2xl">
                        Projects
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-[1800px] mx-auto">
                    {portfolioData.projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} theme="netflix" />
                    ))}
                </div>

            </div>
        </section>
    );
}

function ProjectCard({ project, index, theme = "netflix" }: { project: any, index: number, theme?: "netflix" | "prime" }) {
    const accentColor = theme === "netflix" ? "text-action-red" : "text-prime-blue";
    const hoverBorder = theme === "netflix" ? "hover:border-action-red/50" : "hover:border-prime-blue/50";

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`group relative min-h-[300px] md:h-[320px] bg-gray-900 border border-white/5 rounded-lg overflow-hidden shadow-2xl transition-all duration-500 hover:z-20 hover:scale-[1.02] ${hoverBorder}`}
            style={{ transformStyle: "preserve-3d" }}
        >
            {/* Poster Image Placeholder / Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-10`} />
            <div className="absolute inset-0 bg-gray-800 transition-transform duration-700">
                {/* Simulated Image */}
                <div className={`w-full h-full opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gray-600 via-gray-900 to-black`} />
            </div>

            {/* Hover Video Preview Placeholder */}
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300 z-15" />

            {/* Content */}
            <div className="absolute inset-0 z-20 p-6 md:p-8 flex flex-col justify-end">
                {/* Match Score (Netflix Style) */}
                <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                    <span className="text-green-400 font-bold text-xs">98% Match</span>
                    <span className="text-gray-400 text-[10px] border border-gray-600 px-1">HD</span>
                </div>

                <h3 className={`text-xl md:text-2xl font-bold font-serif text-white mb-2 leading-tight group-hover:${theme === 'netflix' ? 'text-action-red' : 'text-prime-blue'} transition-colors drop-shadow-lg`}>
                    {project.title}
                </h3>

                {/* Genre Tags */}
                <div className="flex flex-wrap gap-2 text-xs text-gray-300 mb-6 font-mono tracking-wide">
                    {project.tech.map((t: string, i: number) => (
                        <span key={i} className="flex items-center">
                            {i > 0 && <span className={`mr-2 ${accentColor}`}>•</span>}
                            {t}
                        </span>
                    ))}
                </div>

                {/* Buttons (Play/More Info) */}
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    {project.github && (
                        <a href={project.github} target="_blank" className="flex-1 bg-white text-black py-2.5 rounded-sm font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors uppercase tracking-widest">
                            <Github size={16} fill="black" /> View Code
                        </a>
                    )}
                </div>

                <p className="text-gray-400 text-sm mt-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 font-light">
                    {project.description}
                </p>
            </div>
        </motion.div>
    );
}
