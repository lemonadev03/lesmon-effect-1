'use client';

import { motion, MotionValue, useTransform } from 'framer-motion';
import { Marker } from 'react-simple-maps';
import type { PinLocation } from '@/lib/data/pinLocations';

interface MapPinProps {
  location: PinLocation;
  index: number;
  totalPins: number;
  scrollProgress: MotionValue<number>;
}

export function MapPin({ location, index, totalPins, scrollProgress }: MapPinProps) {
  // Calculate the threshold for this pin based on its index
  // Pins appear staggered as scroll progresses
  const pinStart = index / totalPins;
  const pinEnd = (index + 0.5) / totalPins;

  // Transform scroll progress to this pin's animation progress
  const pinProgress = useTransform(scrollProgress, [pinStart, pinEnd], [0, 1]);
  const opacity = useTransform(pinProgress, [0, 0.3], [0, 1]);
  const scale = useTransform(pinProgress, [0, 0.5, 0.8, 1], [0, 1.2, 0.9, 1]);
  const y = useTransform(pinProgress, [0, 0.5, 1], [-30, 5, 0]);
  const glowOpacity = useTransform(pinProgress, [0.3, 0.6, 1], [0, 0.8, 0.5]);
  const glowScale = useTransform(pinProgress, [0.3, 0.7, 1], [0.5, 1.3, 1]);

  return (
    <Marker coordinates={location.coordinates}>
      <motion.g style={{ opacity }}>
        {/* Large outer glow */}
        <motion.circle
          r={16}
          fill="url(#pin-glow)"
          style={{
            opacity: glowOpacity,
            scale: glowScale,
          }}
        />

        {/* Pin shadow on the ground */}
        <motion.ellipse
          cx={0}
          cy={10}
          rx={5}
          ry={2.5}
          fill="rgba(0,0,0,0.15)"
          style={{ scale }}
        />

        {/* Main pin marker */}
        <motion.circle
          r={7}
          fill="url(#pin-gradient)"
          stroke="white"
          strokeWidth={2.5}
          filter="drop-shadow(0 2px 4px rgba(0,0,0,0.2))"
          style={{
            scale,
            y,
          }}
        />

        {/* Inner highlight for 3D effect */}
        <motion.circle
          cx={-2}
          cy={-2}
          r={2.5}
          fill="rgba(255,255,255,0.5)"
          style={{
            scale,
            y,
          }}
        />
      </motion.g>
    </Marker>
  );
}
