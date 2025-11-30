import React, { useState, useEffect, useMemo } from "react";
import {
    ComposableMap,
    Geographies,
    Geography,
    Sphere,
    Graticule,
    Line,
    Marker
} from "react-simple-maps";
import { scaleLinear } from "d3-scale";

const geoUrl = "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

// Futuristic nodes
const nodes = [
    { coordinates: [10, 10] },
    { coordinates: [80, 20] },
    { coordinates: [-10, -20] },
    { coordinates: [40, -10] },
    { coordinates: [100, 50] },
    { coordinates: [150, 20] },
    { coordinates: [-80, 40] },
    { coordinates: [-30, 10] },
    { coordinates: [20, -50] },
    { coordinates: [70, -20] },
];

// Connections between nodes
const lines = [
    { start: [10, 10], end: [80, 20] },
    { start: [-10, -20], end: [40, -10] },
    { start: [100, 50], end: [150, 20] },
    { start: [-80, 40], end: [-30, 10] },
    { start: [20, -50], end: [70, -20] },
    { start: [10, 10], end: [-10, -20] }, // Extra connections
    { start: [40, -10], end: [70, -20] },
];

const Globe3D = () => {
    const [rotation, setRotation] = useState([0, 0, 0]);
    const [isDragging, setIsDragging] = useState(false);
    const [lastPosition, setLastPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        let animationFrameId;

        const animate = () => {
            if (!isDragging) {
                setRotation((r) => [r[0] + 0.2, r[1], r[2]]);
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => cancelAnimationFrame(animationFrameId);
    }, [isDragging]);

    const handlePointerDown = (e) => {
        setIsDragging(true);
        setLastPosition({ x: e.clientX, y: e.clientY });
    };

    const handlePointerMove = (e) => {
        if (!isDragging) return;

        const dx = e.clientX - lastPosition.x;
        const dy = e.clientY - lastPosition.y;

        setRotation((r) => [r[0] + dx * 0.5, r[1] - dy * 0.5, r[2]]);
        setLastPosition({ x: e.clientX, y: e.clientY });
    };

    const handlePointerUp = () => {
        setIsDragging(false);
    };

    return (
        <div
            style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", cursor: isDragging ? "grabbing" : "grab" }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
        >
            <ComposableMap
                projection="geoOrthographic"
                projectionConfig={{
                    scale: 150,
                    rotate: rotation,
                }}
                width={400}
                height={400}
                style={{ width: "100%", height: "100%" }}
            >
                <defs>
                    <linearGradient id="globe-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#a855f7" stopOpacity="0.2" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Globe Background/Atmosphere */}
                <Sphere stroke="#333" strokeWidth={0.5} fill="url(#globe-gradient)" />
                <Graticule stroke="rgba(255, 255, 255, 0.05)" strokeWidth={0.5} />

                <Geographies geography={geoUrl}>
                    {({ geographies }) =>
                        geographies.map((geo) => (
                            <Geography
                                key={geo.rsmKey}
                                geography={geo}
                                fill="rgba(3, 3, 3, 0.8)"
                                stroke="#6366f1"
                                strokeWidth={0.5}
                                style={{
                                    default: { outline: "none", filter: "url(#glow)" },
                                    hover: { fill: "#1e1e24", outline: "none", stroke: "#a855f7", strokeWidth: 1 },
                                    pressed: { fill: "#1e1e24", outline: "none" },
                                }}
                            />
                        ))
                    }
                </Geographies>

                {lines.map((line, index) => (
                    <Line
                        key={index}
                        from={line.start}
                        to={line.end}
                        stroke="#fbbf24"
                        strokeWidth={1}
                        strokeLinecap="round"
                        strokeDasharray="4 4"
                        style={{
                            animation: "dash 1s linear infinite",
                            opacity: 0.5,
                        }}
                    />
                ))}

                {nodes.map(({ coordinates }, index) => (
                    <Marker key={index} coordinates={coordinates}>
                        <circle r={2} fill="#fbbf24" />
                        <circle
                            r={2}
                            fill="none"
                            stroke="#fbbf24"
                            strokeWidth={1}
                            style={{ animation: "pulse 1.5s infinite" }}
                        />
                    </Marker>
                ))}
            </ComposableMap>
        </div>
    );
};

export default Globe3D;
