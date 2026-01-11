"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Canvas, useFrame } from "@react-three/fiber";

// 1. This is the 3D Object Component
function RotatingShape() {
  const meshRef = useRef<any>(null);

  // This runs every single frame (60 times a second) to spin the object
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} scale={2}>
      {/* The Shape: A Torus Knot (Complex donut) */}
      <torusKnotGeometry args={[1, 0.3, 100, 16]} />
      {/* The Skin: Purple Wireframe */}
      <meshStandardMaterial color="#a855f7" wireframe />
    </mesh>
  );
}

// 2. This is the Main Hero Section
export default function Hero() {
  const comp = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // GSAP Animation for the text
      gsap.from(".hero-title", {
        opacity: 0,
        y: 100,
        duration: 1,
        ease: "power4.out",
        stagger: 0.2,
        delay: 0.5 // Wait a bit for the 3D to load
      });
    }, comp);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={comp} className="relative h-screen w-full flex flex-col items-center justify-center bg-black text-white overflow-hidden">
      
      {/* LAYER 1: The 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          {/* Lights */}
          <ambientLight intensity={1} />
          <directionalLight position={[2, 5, 2]} />
          {/* Our Shape */}
          <RotatingShape />
        </Canvas>
      </div>

      {/* LAYER 2: The HTML Content */}
      <div className="z-10 flex flex-col items-center text-center pointer-events-none">
        <h1 className="hero-title text-9xl font-bold mix-blend-difference">NEXT LEVEL</h1>
        <h1 className="hero-title text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          WEB DESIGN
        </h1>
      </div>

    </div>
  );
}