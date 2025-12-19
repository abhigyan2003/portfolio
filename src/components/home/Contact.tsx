"use client";
import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Mail, Linkedin, Github, Film, Instagram, Database } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-8 flex items-center justify-center bg-transparent relative overflow-hidden">

            {/* Scrolling Credits Effect Background (Subtle) */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-10 w-px h-full bg-white/10"></div>
                <div className="absolute top-0 right-10 w-px h-full bg-white/10"></div>
            </div>

            <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="border border-white/5 bg-black/20 backdrop-blur-md p-8 relative"
                >
                    {/* Corner Marks */}
                    <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-sheen-gold" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-sheen-gold" />

                    <div className="inline-block mb-4 p-2 rounded-full bg-white/5 border border-white/10 text-action-red">
                        <Film size={20} />
                    </div>

                    <h2 className="text-xs font-bold text-gray-500 uppercase tracking-[0.3em] mb-3">
                        End of Scene
                    </h2>

                    <h3 className="text-2xl md:text-4xl font-bold text-poster-white mb-4 font-serif">
                        Let's Roll Credits?
                    </h3>

                    <p className="text-base text-gray-400 mb-6 max-w-lg mx-auto font-light leading-relaxed">
                        <span className="text-white font-medium">Contact me.</span>
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href={`mailto:${portfolioData.personal.email}`}
                            className="w-full sm:w-auto px-8 py-3 bg-sheen-gold hover:bg-white text-black font-bold uppercase tracking-widest text-xs transition-all duration-300"
                        >
                            EMAIL (send script)
                        </a>

                        <div className="flex gap-3">
                            <a
                                href={portfolioData.personal.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 border border-white/20 text-white hover:border-sheen-gold hover:text-sheen-gold transition-all duration-300"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href={portfolioData.personal.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 border border-white/20 text-white hover:border-sheen-gold hover:text-sheen-gold transition-all duration-300"
                            >
                                <Github size={18} />
                            </a>
                            <a
                                href="https://www.instagram.com/ssup.abhigyan/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 border border-white/20 text-white hover:border-sheen-gold hover:text-sheen-gold transition-all duration-300"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="https://www.kaggle.com/abhigyan2004"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 border border-white/20 text-white hover:border-sheen-gold hover:text-sheen-gold transition-all duration-300 flex items-center justify-center"
                                title="Kaggle"
                            >
                                <svg
                                    role="img"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    width="18"
                                    height="18"
                                >
                                    <path d="M20.693 21.84h-4.225l-4.757-6.071-1.071 1.071v5H6.385V2.16h4.255v11.397l7.864-11.411H23.08l-6.852 9.07 4.465 10.624h.001z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

