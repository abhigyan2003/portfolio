"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Cylinder, Float, Environment } from "@react-three/drei";
import * as THREE from "three";

const METAL = "#1a1a1a";
const METAL_EDGE = "#2e2e2e";
const FILM_BLACK = "#050505";
const FILM_WHITE = "#f5f5f5";

function Reel(props: any) {
    const ref = useRef<THREE.Group>(null);
    const [hovered, setHover] = useState(false);

    useFrame((_, delta) => {
        if (!ref.current) return;

        // 🎥 MUCH SLOWER, CINEMATIC ROTATION
        ref.current.rotation.y += delta * 0.2;
ref.current.rotation.z += delta * 0.05;


        if (hovered) {
            ref.current.rotation.y += delta * 0.12;
        }
    });

    return (
        <group
            ref={ref}
            {...props}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
        >
            {/* ===== TOP PLATE ===== */}
            <Cylinder args={[3.6, 3.6, 0.08, 128]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 1]}>
                <meshStandardMaterial color={METAL} roughness={0.35} metalness={0.9} />
            </Cylinder>

            <Cylinder args={[3.63, 3.63, 0.02, 128]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 1.05]}>
                <meshStandardMaterial color={METAL_EDGE} roughness={0.15} metalness={1} />
            </Cylinder>

            {/* Hub */}
            <Cylinder args={[1.1, 1.1, 0.2, 64]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 1.02]}>
                <meshStandardMaterial color="#2b2b2b" roughness={0.4} metalness={0.75} />
            </Cylinder>

            {/* ===== FILM ROLL ===== */}
            <Cylinder args={[3.2, 3.2, 1.9, 128]} rotation={[Math.PI / 2, 0, 0]}>
                <meshStandardMaterial color={FILM_BLACK} roughness={0.35} metalness={0.15} />
            </Cylinder>

            {/* ===== BOTTOM PLATE ===== */}
            <Cylinder args={[3.6, 3.6, 0.08, 128]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -1]}>
                <meshStandardMaterial color={METAL} roughness={0.35} metalness={0.9} />
            </Cylinder>

            <Cylinder args={[3.63, 3.63, 0.02, 128]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -1.05]}>
                <meshStandardMaterial color={METAL_EDGE} roughness={0.15} metalness={1} />
            </Cylinder>
        </group>
    );
}

/* ================= FILM STRIP TAIL ================= */
function FilmStrip() {
    return (
        <group position={[2.5, -0.3, 0]} rotation={[0, 0, -0.3]}>
            {Array.from({ length: 22 }).map((_, i) => {
                const curve = Math.sin(i * 0.25) * 0.4;
                return (
                    <group key={i} position={[i * 0.45, curve, 0]} rotation={[0, 0, curve * 0.15]}>
                        {/* Film body */}
                        <mesh>
                            <planeGeometry args={[0.42, 1.1]} />
                            <meshStandardMaterial color={FILM_BLACK} roughness={0.4} />
                        </mesh>

                        {/* Sprocket holes */}
                        <mesh position={[0, 0.42, 0.01]}>
                            <planeGeometry args={[0.3, 0.12]} />
                            <meshStandardMaterial color={FILM_WHITE} />
                        </mesh>
                        <mesh position={[0, -0.42, 0.01]}>
                            <planeGeometry args={[0.3, 0.12]} />
                            <meshStandardMaterial color={FILM_WHITE} />
                        </mesh>
                    </group>
                );
            })}
        </group>
    );
}

export default function FilmReel() {
    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <Canvas
                className="pointer-events-auto"
                camera={{ position: [0, 0, 16], fov: 32 }}
                gl={{ alpha: true }}
            >
                {/* Lighting */}
                <ambientLight intensity={0.35} />

                <spotLight
                    position={[12, 14, 10]}
                    angle={0.3}
                    penumbra={1}
                    intensity={3.5}
                    color="#fff1c1"
                />

                <pointLight
                    position={[-12, -8, -10]}
                    intensity={2.2}
                    color="#93c5fd"
                />

                <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
                    <Reel position={[0, 0, 0]} scale={1.4} />
                    <FilmStrip />
                </Float>

                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
