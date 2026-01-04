'use client';

import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import { PhilippinesMap } from '@/components/PhilippinesMap';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Transform scroll progress to pin visibility (0-1)
  const pinProgress = useTransform(scrollYProgress, [0.15, 0.7], [0, 1]);

  return (
    <div ref={containerRef} className="relative h-[250vh]">
      {/* Fixed background gradient */}
      <div className="fixed inset-0 gradient-bg" />

      {/* 3D Map Container - Fixed position with perspective */}
      <div className="fixed inset-0 flex items-center justify-center" style={{ perspective: '1200px' }}>
        <div
          className="w-full max-w-2xl mx-4"
          style={{
            transform: 'rotateX(45deg) rotateZ(-5deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Shadow beneath the map */}
          <div
            className="absolute inset-0 bg-black/20 blur-3xl rounded-3xl"
            style={{
              transform: 'translateZ(-50px) translateY(30px) scale(0.9)',
            }}
          />

          {/* The 3D map card */}
          <div
            className="relative map-container-3d overflow-hidden"
            style={{
              transformStyle: 'preserve-3d',
              boxShadow: '0 50px 100px -20px rgba(0,0,0,0.25), 0 30px 60px -30px rgba(0,0,0,0.3)',
            }}
          >
            <PhilippinesMap scrollProgress={pinProgress} />
          </div>
        </div>
      </div>

      {/* Scroll sections */}
      <div className="relative z-10 pointer-events-none">
        <div className="h-screen" />
        <div className="h-screen" />
        <div className="h-[50vh]" />
      </div>
    </div>
  );
}
