"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Clapperboard({ className }: { className?: string }) {
    return (
        <motion.div
            className={`relative w-24 h-20 ${className}`}
            initial="closed"
            animate="open"
        >
            {/* Top Stick (The Clapper) */}
            <motion.div
                className="absolute top-0 left-0 w-full h-4 bg-white border border-black origin-bottom-left z-20 flex"
                initial={{ rotate: -20 }}
                animate={{ rotate: 0 }}
                transition={{
                    duration: 0.4,
                    repeat: 1,
                    repeatType: "reverse",
                    repeatDelay: 2,
                    ease: "easeInOut"
                }}
            >
                {/* Chevrons */}
                <div className="w-4 h-full bg-black -skew-x-[20deg] ml-2" />
                <div className="w-4 h-full bg-black -skew-x-[20deg] ml-2" />
                <div className="w-4 h-full bg-black -skew-x-[20deg] ml-2" />
            </motion.div>

            {/* Bottom Stick (Stationary part of top) */}
            <div className="absolute top-4 left-0 w-full h-4 bg-white border border-black flex z-10">
                <div className="w-4 h-full bg-black -skew-x-[20deg] ml-2" />
                <div className="w-4 h-full bg-black -skew-x-[20deg] ml-2" />
                <div className="w-4 h-full bg-black -skew-x-[20deg] ml-2" />
            </div>

            {/* Main Board */}
            <div className="absolute top-8 left-0 w-full h-12 bg-black border-2 border-white rounded-b-sm p-1 flex flex-col justify-between">
                <div className="flex justify-between text-[4px] text-white font-mono opacity-80">
                    <span>PROD. DIRECTORS CUT</span>
                </div>
                <div className="flex justify-between items-end border-t border-white/30 pt-1">
                    <div className="flex flex-col">
                        <span className="text-[3px] text-gray-400">SCENE</span>
                        <span className="text-[6px] text-white leading-none">01</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[3px] text-gray-400">TAKE</span>
                        <span className="text-[6px] text-white leading-none">1A</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[3px] text-gray-400">ROLL</span>
                        <span className="text-[6px] text-white leading-none">24</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
