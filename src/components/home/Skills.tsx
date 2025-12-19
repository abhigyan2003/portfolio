"use client";
import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
    const categories = [
        { name: "Languages", skills: portfolioData.skills.languages, color: "text-sci-fi-cyan", border: "border-sci-fi-cyan" },
        { name: "Frameworks", skills: portfolioData.skills.frameworks, color: "text-neon-purple", border: "border-neon-purple" },
        { name: "Tools", skills: portfolioData.skills.tools, color: "text-hulu-green", border: "border-hulu-green" },
        { name: "Databases", skills: portfolioData.skills.databases, color: "text-prime-blue", border: "border-prime-blue" },
    ];

    return (
        <section id="skills" className="py-10 relative bg-transparent overflow-hidden">

            {/* Cyberpunk Grid Background */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,#00f3ff05_1px,transparent_1px),linear-gradient(to_right,#00f3ff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:linear-gradient(to_top,black,transparent)] pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mb-8 text-center"
                >
                    <h2 className="text-3xl font-bold font-serif uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-sci-fi-cyan via-white to-neon-purple drop-shadow-[0_0_10px_rgba(0,243,255,0.3)]">
                        Skills
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-4">
                    {categories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`group relative bg-gray-900/50 backdrop-blur-sm border border-white/10 p-5 rounded-lg overflow-hidden hover:border-opacity-100 transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,0,0,0.5)]`}
                        >
                            {/* Hover Glow Effect */}
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-br from-transparent to-${category.border.replace('border-', '')}`} />

                            <h4 className={`text-lg font-bold mb-3 font-serif uppercase tracking-wider ${category.color} flex items-center justify-between`}>
                                {category.name}
                            </h4>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, i) => (
                                    <span
                                        key={i}
                                        className="relative overflow-hidden px-3 py-1 bg-black border border-white/10 text-gray-400 text-xs font-mono uppercase tracking-wide hover:text-white hover:border-white/50 transition-all cursor-default"
                                    >
                                        <span className={`absolute top-0 right-0 w-1 h-1 ${category.color.replace('text-', 'bg-')} opacity-0 group-hover:opacity-100`} />
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Awards / Certifications - Holographic Style */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-8 border-t border-white/10 pt-6"
                >
                    <h3 className="text-center text-sm font-bold font-serif text-gray-400 mb-6 flex items-center justify-center gap-4 uppercase tracking-widest">
                        Certifications & Courses
                    </h3>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {portfolioData.certifications.map((cert, index) => (
                            <div key={index} className="flex items-center gap-3 bg-white/5 p-3 border border-white/5 hover:border-neon-purple/30 transition-colors rounded-sm">
                                <div className="text-neon-purple text-lg font-black">
                                    ★
                                </div>
                                <div>
                                    <h5 className="text-white font-bold text-xs tracking-wide">{cert.title}</h5>
                                    <p className="text-gray-600 text-[10px] uppercase tracking-widest">Certification</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

