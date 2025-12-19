"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Aperture } from "lucide-react";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Filmography", href: "#projects" },
    { name: "Production", href: "#skills" },
    { name: "Timeline", href: "#experience" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 rounded-b-xl ${isScrolled ? "bg-cinema-black/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-1.5 border border-white/20 rounded-sm group-hover:border-sheen-gold transition-colors">
                        <Aperture size={20} className="text-white group-hover:text-sheen-gold transition-colors" />
                    </div>
                    <span className="text-lg font-bold font-mono tracking-tighter text-white">
                        ABHIGYAN<span className="text-action-red">.</span>BORAH
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 items-center">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors relative group"
                        >
                            <span className="relative z-10">{link.name}</span>
                            <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-action-red transition-all group-hover:w-full" />
                        </Link>
                    ))}
                    <div className="w-px h-6 bg-white/20 mx-4" />
                    <a
                        href="/resume.pdf"
                        download
                        className="text-[10px] font-mono text-sheen-gold border border-sheen-gold/30 px-3 py-1.5 rounded-full hover:bg-sheen-gold hover:text-black transition-all cursor-pointer uppercase tracking-widest"
                    >
                        RESUME
                    </a>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <a
                        href="/resume.pdf"
                        download
                        className="text-[10px] font-mono text-sheen-gold border border-sheen-gold/30 px-2 py-1 rounded-full hover:bg-sheen-gold hover:text-black transition-colors"
                    >
                        RESUME
                    </a>
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white hover:text-sheen-gold transition-colors">
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-cinema-black border-b border-white/10 overflow-hidden"
                >
                    <div className="flex flex-col p-6 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-bold uppercase tracking-widest text-gray-300 hover:text-action-red"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </motion.div>
            )}
        </nav>
    );
}

