"use client";
import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Clapperboard } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="relative bg-transparent py-10">



            <div className="max-w-4xl mx-auto px-6 relative z-0">
                {/* Background Script Overlay */}
                <div className="absolute -top-20 -left-20 opacity-[0.03] select-none text-9xl font-serif font-bold text-white z-0 rotate-12">
                    BIOGRAPHY
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative bg-black/40 border-y border-white/10 p-10 md:p-16 backdrop-blur-sm"
                >
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-cinema-black border border-white/20 text-xs font-mono text-sheen-gold uppercase tracking-widest">
                        Director's Profile
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center font-serif text-white">
                        The Architect
                    </h2>

                    <div className="text-lg md:text-xl text-gray-300 leading-relaxed font-light text-center mb-10">
                        "{portfolioData.summary}"
                    </div>


                </motion.div>
            </div>
        </section>
    );
}



