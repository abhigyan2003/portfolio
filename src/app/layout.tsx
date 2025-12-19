import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google"; // Corrected font name
import "./globals.css";
import ScrollBackground from "@/components/common/ScrollBackground";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Using 'JetBrains Mono' correctly if available in next/font/google, or fallback to 'Courier New' if uncertain, 
// but JetBrains Mono is standard. Checking docs... yes, JetBrains_Mono is available.
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
    title: "Abhigyan Borah | AI Researcher & Agentic AI Engineer",
    description: "Portfolio of Abhigyan Borah - AI Researcher, MLOps Engineer, and Full Stack Developer.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-transparent text-white antialiased`}>
                <ScrollBackground />
                {children}
            </body>
        </html>
    );
}
