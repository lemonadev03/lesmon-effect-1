'use client';

import { useEffect, useState } from 'react';
import { MotionValue, useTransform } from 'framer-motion';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection } from 'geojson';
import { MapPin } from './MapPin';
import { PIN_LOCATIONS } from '@/lib/data/pinLocations';

const GEO_URL = '/maps/philippines.topo.json';

interface PhilippinesMapProps {
  scrollProgress: MotionValue<number>;
}

export function PhilippinesMap({ scrollProgress }: PhilippinesMapProps) {
  const [geoData, setGeoData] = useState<FeatureCollection | null>(null);

  useEffect(() => {
    fetch(GEO_URL)
      .then((response) => response.json())
      .then((topology: Topology<{ 'PH_Adm1_Regions.shp': GeometryCollection }>) => {
        const geojson = feature(topology, topology.objects['PH_Adm1_Regions.shp']);
        setGeoData(geojson as FeatureCollection);
      })
      .catch((error) => console.error('Error loading map:', error));
  }, []);

  if (!geoData) {
    return (
      <div className="relative w-full aspect-[3/4] flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl">
        <div className="text-slate-400 animate-pulse">Loading map...</div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[3/4] bg-gradient-to-br from-slate-50 via-white to-slate-100 rounded-3xl p-4">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          center: [122.5, 11.5],
          scale: 1800,
        }}
        className="w-full h-full"
        style={{
          width: '100%',
          height: '100%',
        }}
      >
        <defs>
          {/* Map gradient for a subtle 3D effect */}
          <linearGradient id="map-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a5d8e6" />
            <stop offset="50%" stopColor="#89c9db" />
            <stop offset="100%" stopColor="#6bb8ce" />
          </linearGradient>

          {/* Pin gradient - vibrant coral/orange */}
          <radialGradient id="pin-gradient" cx="35%" cy="35%">
            <stop offset="0%" stopColor="#ff9a76" />
            <stop offset="40%" stopColor="#ff7043" />
            <stop offset="100%" stopColor="#e64a19" />
          </radialGradient>

          {/* Pin outer glow - warm orange */}
          <radialGradient id="pin-glow" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#ff7043" stopOpacity="0.7" />
            <stop offset="60%" stopColor="#ff7043" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ff7043" stopOpacity="0" />
          </radialGradient>

          {/* Map shadow filter */}
          <filter id="map-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#64748b" floodOpacity="0.12" />
          </filter>
        </defs>

        <Geographies geography={geoData}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="url(#map-gradient)"
                stroke="#5ba3b5"
                strokeWidth={0.75}
                filter="url(#map-shadow)"
                style={{
                  default: {
                    fill: 'url(#map-gradient)',
                    stroke: '#5ba3b5',
                    strokeWidth: 0.75,
                    outline: 'none',
                  },
                  hover: {
                    fill: 'url(#map-gradient)',
                    stroke: '#5ba3b5',
                    strokeWidth: 0.75,
                    outline: 'none',
                  },
                  pressed: {
                    fill: 'url(#map-gradient)',
                    stroke: '#5ba3b5',
                    strokeWidth: 0.75,
                    outline: 'none',
                  },
                }}
              />
            ))
          }
        </Geographies>

        {/* Render all pins with scroll-based animation */}
        {PIN_LOCATIONS.map((location, index) => (
          <MapPin
            key={location.id}
            location={location}
            index={index}
            totalPins={PIN_LOCATIONS.length}
            scrollProgress={scrollProgress}
          />
        ))}
      </ComposableMap>
    </div>
  );
}
