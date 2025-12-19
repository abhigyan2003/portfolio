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
        [0, 0.5, 1], // Smoother transition point
        ["#000000", "#111827", "#020617"]
    );

    return (
        <motion.div
            className="fixed inset-0 -z-50 pointer-events-none"
            style={{
                backgroundColor,
            }}
        />
    );
}
