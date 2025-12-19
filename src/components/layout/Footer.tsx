import React from "react";

export default function Footer() {
    return (
        <footer className="py-12 bg-transparent border-t border-white/5 text-center relative z-10">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-4">
                <div className="text-2xl font-bold font-serif text-white tracking-widest uppercase opacity-20 hover:opacity-100 transition-opacity">
                    Abhigyan Studios
                </div>
                <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">
                    <p>
                        © {new Date().getFullYear()} Directed & Produced by Abhigyan Borah.
                    </p>
                    <p className="mt-2">
                        No pixels were harmed in the making of this portfolio.
                    </p>
                </div>
            </div>
        </footer>
    );
}
