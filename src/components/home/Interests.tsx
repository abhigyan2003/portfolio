"use client";
import React from "react";
import { interestsData } from "@/data/interests";

export default function Interests() {
    return (
        <section id="interests" className="py-8 relative bg-transparent border-t border-white/5 opacity-60 hover:opacity-100 transition-opacity">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-xl font-bold text-gray-500 font-serif uppercase tracking-widest mb-6">
                    Personal Pursuits
                </h2>

                <div className="flex flex-wrap justify-center gap-4">
                    {interestsData.map((interest, index) => (
                        <div
                            key={index}
                            className="px-4 py-2 border border-white/10 rounded-full bg-white/5 text-gray-400 text-sm font-mono hover:bg-white/10 hover:text-white transition-colors cursor-default"
                        >
                            {interest.title}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
