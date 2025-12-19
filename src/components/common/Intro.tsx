"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Intro({ onComplete }: { onComplete: () => void }) {
    const [phase, setPhase] = useState<"lights" | "camera" | "clapper" | "action" | "complete">("lights");

    useEffect(() => {
        // Sequence Timing
        const sequence = async () => {
            // Lights
            await new Promise(r => setTimeout(r, 600));
            setPhase("camera");

            // Camera
            await new Promise(r => setTimeout(r, 600));
            setPhase("clapper");

            // Clapperboard appears and waits a beat
            await new Promise(r => setTimeout(r, 600));

            // Action (Triggered conceptually by clapper closing)
            setPhase("action");

            // End
            await new Promise(r => setTimeout(r, 1200));
            onComplete();
        };

        sequence();
    }, [onComplete]);

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
                exit={{ opacity: 0, transition: { duration: 0.8 } }}
            >
                {/* Film Grain Overlay */}
                <div className="absolute inset-0 opacity-[0.15] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] animate-pulse pointer-events-none" />

                {/* Vertical Film Scratches */}
                <div className="absolute left-1/4 h-full w-[1px] bg-white/20 animate-pulse" />
                <div className="absolute right-1/3 h-full w-[2px] bg-white/10 animate-bounce" />

                <div className="flex flex-col items-center justify-center gap-8 relative z-20">
                    {/* Lights & Camera Text */}
                    <div className="h-20 flex items-center justify-center">
                        {phase === "lights" && (
                            <motion.span
                                initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                exit={{ opacity: 0, y: -20, filter: "blur(5px)" }}
                                className="text-5xl md:text-7xl font-black text-white uppercase tracking-widest font-serif"
                            >
                                Lights
                            </motion.span>
                        )}
                        {phase === "camera" && (
                            <motion.span
                                initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                exit={{ opacity: 0, y: -20, filter: "blur(5px)" }}
                                className="text-5xl md:text-7xl font-black text-white uppercase tracking-widest font-serif"
                            >
                                Camera
                            </motion.span>
                        )}
                    </div>

                    {/* Clapperboard & Action */}
                    {(phase === "clapper" || phase === "action") && (
                        <div className="relative flex flex-col items-center">
                            {/* The Clapperboard */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.2 }}
                            >
                                <ClapperLogic triggerAction={phase === "action"} />
                            </motion.div>

                            {/* Action Text - Explodes on top */}
                            {phase === "action" && (
                                <motion.span
                                    initial={{ opacity: 0, scale: 0.5, y: 50 }}
                                    animate={{ opacity: 1, scale: 1.5, y: 0 }}
                                    transition={{ type: "spring", bounce: 0.5 }}
                                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl md:text-9xl font-black text-action-red uppercase tracking-tighter font-serif drop-shadow-[0_0_25px_rgba(230,57,70,1)] z-30"
                                >
                                    ACTION!
                                </motion.span>
                            )}
                        </div>
                    )}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

// Internal Clapper for precise animation control
function ClapperLogic({ triggerAction }: { triggerAction: boolean }) {
    return (
        <div className="relative w-48 h-40">
            {/* Top Stick */}
            <motion.div
                className="absolute top-0 left-0 w-full h-8 bg-white border-2 border-black origin-bottom-left z-20 flex overflow-hidden"
                animate={triggerAction ? { rotate: 0 } : { rotate: -25 }}
                transition={{ duration: 0.1, ease: "easeIn" }}
            >
                <div className="w-8 h-full bg-black -skew-x-[20deg] ml-4" />
                <div className="w-8 h-full bg-black -skew-x-[20deg] ml-4" />
                <div className="w-8 h-full bg-black -skew-x-[20deg] ml-4" />
            </motion.div>

            {/* Bottom Stick (Stationary) */}
            <div className="absolute top-8 left-0 w-full h-8 bg-white border-2 border-black flex overflow-hidden z-10">
                <div className="w-8 h-full bg-black -skew-x-[20deg] ml-4" />
                <div className="w-8 h-full bg-black -skew-x-[20deg] ml-4" />
                <div className="w-8 h-full bg-black -skew-x-[20deg] ml-4" />
            </div>

            {/* Board */}
            <div className="absolute top-16 left-0 w-full h-24 bg-cinema-black/90 border-2 border-white rounded-b-md p-2 flex flex-col justify-between backdrop-blur-sm">
                <div className="flex justify-between text-xs text-white font-mono opacity-80">
                    <span>PROD. THE PORTFOLIO</span>
                    <span>DIR. ABHIGYAN</span>
                </div>
                <div className="grid grid-cols-3 gap-2 border-t border-white/30 pt-2 mt-2 h-full text-center">
                    <div className="flex flex-col justify-center border-r border-white/20">
                        <span className="text-[8px] text-gray-400">SCENE</span>
                        <span className="text-xl text-white font-bold">1</span>
                    </div>
                    <div className="flex flex-col justify-center border-r border-white/20">
                        <span className="text-[8px] text-gray-400">TAKE</span>
                        <span className="text-xl text-white font-bold">1</span>
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="text-[8px] text-gray-400">FPS</span>
                        <span className="text-xl text-white font-bold">60</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
