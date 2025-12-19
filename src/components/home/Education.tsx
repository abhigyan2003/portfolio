"use client";
import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { GraduationCap, MapPin } from "lucide-react";

export default function Education() {
    return (
        <section id="education" className="min-h-[30vh] py-10 relative bg-transparent overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-8 border-l-4 border-sheen-gold pl-6"
                >
                    <h2 className="text-5xl font-black font-serif uppercase tracking-tighter text-white mb-2">
                        Education
                    </h2>
                    <p className="text-gray-400 font-mono text-sm tracking-widest">
                        ACADEMIC BACKGROUND
                    </p>
                </motion.div>

                <div className="grid gap-6">
                    {portfolioData.education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-black/20 border border-white/10 p-8 rounded-lg backdrop-blur-sm hover:border-sheen-gold/30 transition-colors"
                        >
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">{edu.institution}</h3>
                                    <p className="text-sheen-gold font-mono text-sm uppercase tracking-wide mb-4">
                                        {edu.degree}
                                    </p>
                                    <p className="text-gray-300 text-sm mb-2 font-light">
                                        {edu.specialization}
                                    </p>
                                    <div className="flex items-center gap-2 text-gray-500 text-xs mt-4">
                                        <MapPin size={14} />
                                        {edu.location}
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-2 text-right">
                                    <div className="bg-white/5 px-4 py-2 rounded-full border border-white/10 text-white font-mono text-sm">
                                        {edu.duration}
                                    </div>
                                    <div className="text-gray-400 font-bold font-mono text-xl">
                                        {edu.score}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
