"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollBackground() {
    const { scrollYProgress } = useScroll();

    // Transform background gradient colors based on scroll
    // Start: Black (#000000)
    // Middle: Deep Charcoal (#111827)
    // End: Midnight Blue (#020617) - very subtle deep blue
    const backgroundColor = useTransform(
        scrollYProgress,
        [0, 0.6, 1], // Stay black for 60% of the page
        ["#000000", "#000000", "#111827"]
    );

    return (
        <motion.div
            className="fixed inset-0 -z-50 pointer-events-none bg-black"
            style={{
                backgroundColor,
            }}
        />
    );
}
