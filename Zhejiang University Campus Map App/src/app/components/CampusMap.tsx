import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { CampusLocation } from "./campusData";

interface Props {
  locations: CampusLocation[];
  checkedIn: Set<string>;
  onSelectLocation: (loc: CampusLocation) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  academic: "#4a9eff",
  landmark: "#f5c518",
  nature: "#4caf7d",
  cultural: "#c084fc",
  sports: "#fb923c",
};

export function CampusMap({ locations, checkedIn, onSelectLocation }: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mapScale, setMapScale] = useState(1);
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Pinch-zoom support
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      setMapScale((s) => Math.min(3, Math.max(0.6, s - e.deltaY * 0.001)));
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.target instanceof SVGCircleElement || (e.target as Element).closest("g[data-loc]")) return;
    setIsPanning(true);
    panStart.current = { x: e.clientX, y: e.clientY, ox: mapOffset.x, oy: mapOffset.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPanning || !panStart.current) return;
    setMapOffset({
      x: panStart.current.ox + (e.clientX - panStart.current.x),
      y: panStart.current.oy + (e.clientY - panStart.current.y),
    });
  };

  const handlePointerUp = () => {
    setIsPanning(false);
    panStart.current = null;
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none"
      style={{ cursor: isPanning ? "grabbing" : "grab", background: "#07101f" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <motion.div
        className="absolute inset-0"
        style={{
          x: mapOffset.x,
          y: mapOffset.y,
          scale: mapScale,
          transformOrigin: "center center",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
      >
        <svg
          viewBox="0 0 800 600"
          className="w-full h-full"
          style={{ overflow: "visible" }}
        >
          <defs>
            {/* Glows */}
            <filter id="glow-gold" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="glow-soft" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="glow-pin" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>

            {/* Lake gradient */}
            <radialGradient id="lake-grad" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#0a4080" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#062855" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#041830" stopOpacity="0.8" />
            </radialGradient>

            {/* Ground gradient */}
            <radialGradient id="ground-grad" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="#0f1e36" />
              <stop offset="100%" stopColor="#07101f" />
            </radialGradient>

            {/* Building gradient (unchecked) */}
            <linearGradient id="building-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1a2e50" />
              <stop offset="100%" stopColor="#112040" />
            </linearGradient>

            {/* Building gradient (checked) */}
            <linearGradient id="building-grad-checked" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5c518" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#e8a800" stopOpacity="0.1" />
            </linearGradient>

            {/* Green areas */}
            <linearGradient id="green-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1a3d28" />
              <stop offset="100%" stopColor="#0f2418" />
            </linearGradient>

            {/* Shimmer animation for lake */}
            <animate id="shimmer" />
          </defs>

          {/* ── Ground ── */}
          <rect x="0" y="0" width="800" height="600" fill="url(#ground-grad)" />

          {/* ── Outer campus boundary ── */}
          <rect x="30" y="30" width="740" height="540" rx="4"
            fill="none" stroke="rgba(245,197,24,0.12)" strokeWidth="1.5" strokeDasharray="8 4" />

          {/* ── Green areas / parks ── */}
          <ellipse cx="400" cy="440" rx="120" ry="45" fill="url(#green-grad)" opacity="0.7" />
          <ellipse cx="120" cy="200" rx="65" ry="40" fill="url(#green-grad)" opacity="0.6" />
          <ellipse cx="680" cy="260" rx="50" ry="35" fill="url(#green-grad)" opacity="0.6" />
          <ellipse cx="650" cy="490" rx="55" ry="30" fill="url(#green-grad)" opacity="0.5" />
          <ellipse cx="100" cy="480" rx="45" ry="30" fill="url(#green-grad)" opacity="0.5" />

          {/* ── Roads / pathways ── */}
          {/* Main north-south axis */}
          <line x1="400" y1="30" x2="400" y2="570" stroke="rgba(30,60,100,0.8)" strokeWidth="14" />
          <line x1="400" y1="30" x2="400" y2="570" stroke="rgba(245,197,24,0.04)" strokeWidth="1" />
          {/* Main east-west axis */}
          <line x1="30" y1="300" x2="770" y2="300" stroke="rgba(30,60,100,0.8)" strokeWidth="14" />
          <line x1="30" y1="300" x2="770" y2="300" stroke="rgba(245,197,24,0.04)" strokeWidth="1" />
          {/* Secondary roads */}
          <line x1="200" y1="30" x2="200" y2="570" stroke="rgba(20,45,80,0.7)" strokeWidth="8" />
          <line x1="600" y1="30" x2="600" y2="570" stroke="rgba(20,45,80,0.7)" strokeWidth="8" />
          <line x1="30" y1="150" x2="770" y2="150" stroke="rgba(20,45,80,0.7)" strokeWidth="8" />
          <line x1="30" y1="450" x2="770" y2="450" stroke="rgba(20,45,80,0.7)" strokeWidth="8" />
          {/* Diagonal paths */}
          <line x1="200" y1="150" x2="400" y2="300" stroke="rgba(20,45,80,0.5)" strokeWidth="5" />
          <line x1="600" y1="150" x2="400" y2="300" stroke="rgba(20,45,80,0.5)" strokeWidth="5" />
          <line x1="200" y1="450" x2="400" y2="300" stroke="rgba(20,45,80,0.5)" strokeWidth="5" />
          <line x1="600" y1="450" x2="400" y2="300" stroke="rgba(20,45,80,0.5)" strokeWidth="5" />

          {/* ── Qizhen Lake ── */}
          <ellipse cx="310" cy="290" rx="95" ry="72" fill="url(#lake-grad)" />
          <ellipse cx="310" cy="290" rx="95" ry="72" fill="none" stroke="rgba(100,180,255,0.2)" strokeWidth="1.5" />
          {/* Lake shimmer lines */}
          <line x1="265" y1="278" x2="310" y2="278" stroke="rgba(100,180,255,0.15)" strokeWidth="1" />
          <line x1="255" y1="290" x2="330" y2="290" stroke="rgba(100,180,255,0.1)" strokeWidth="1" />
          <line x1="265" y1="302" x2="320" y2="302" stroke="rgba(100,180,255,0.12)" strokeWidth="1" />
          <text x="310" y="295" textAnchor="middle" fontSize="10" fill="rgba(100,180,255,0.45)"
            style={{ fontFamily: "'Noto Serif SC', serif" }}>启真湖</text>

          {/* ── Generic background buildings (non-interactive) ── */}
          {[
            [60, 60, 80, 50], [60, 120, 80, 50], [60, 330, 80, 50], [60, 390, 80, 50],
            [440, 60, 80, 50], [520, 60, 80, 50], [640, 60, 80, 50], [700, 60, 80, 50],
            [440, 350, 80, 50], [520, 350, 80, 50],
            [640, 330, 80, 50], [700, 330, 80, 50],
            [440, 470, 80, 50], [520, 470, 80, 50],
            [240, 470, 80, 50], [320, 470, 80, 50],
            [240, 60, 80, 50], [320, 60, 80, 50],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="3"
              fill="url(#building-grad)" stroke="rgba(30,60,100,0.6)" strokeWidth="0.5" opacity="0.6" />
          ))}

          {/* ── Interactive location buildings / markers ── */}
          {locations.map((loc) => {
            const checked = checkedIn.has(loc.id);
            const hovered = hoveredId === loc.id;
            const color = CATEGORY_COLORS[loc.category];

            // Building footprints for interactive locations
            const footprints: Record<string, [number, number, number, number]> = {
              "main-gate": [350, 525, 100, 30],
              "library": [155, 140, 90, 65],
              "mengminwei": [488, 150, 85, 58],
              "sports-center": [510, 370, 100, 65],
              "yuanzheng-hall": [350, 128, 80, 55],
              "life-sciences": [148, 330, 85, 58],
            };

            return (
              <g key={loc.id} data-loc={loc.id}
                style={{ cursor: "pointer" }}
                onClick={(e) => { e.stopPropagation(); onSelectLocation(loc); }}
                onMouseEnter={() => setHoveredId(loc.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Building footprint (except lake) */}
                {footprints[loc.id] && (
                  <rect
                    x={footprints[loc.id][0]} y={footprints[loc.id][1]}
                    width={footprints[loc.id][2]} height={footprints[loc.id][3]}
                    rx="3"
                    fill={checked ? `${color}22` : "url(#building-grad)"}
                    stroke={checked ? color : "rgba(30,60,100,0.8)"}
                    strokeWidth={checked ? 1.5 : 0.8}
                    filter={checked ? "url(#glow-soft)" : undefined}
                  />
                )}

                {/* Glow aura for checked-in */}
                {checked && (
                  <circle
                    cx={loc.x} cy={loc.y} r={28}
                    fill={`${color}12`}
                    filter="url(#glow-soft)"
                  />
                )}

                {/* Pulse ring */}
                {checked && (
                  <motion.circle
                    cx={loc.x} cy={loc.y} r={18}
                    fill="none"
                    stroke={color}
                    strokeWidth="1.5"
                    initial={{ r: 14, opacity: 0.8 }}
                    animate={{ r: 32, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut" }}
                  />
                )}

                {/* Pin body */}
                <circle
                  cx={loc.x} cy={loc.y} r={hovered ? 13 : 10}
                  fill={checked ? color : `${color}33`}
                  stroke={color}
                  strokeWidth={checked ? 2 : 1.5}
                  filter={checked || hovered ? "url(#glow-pin)" : undefined}
                  style={{ transition: "r 0.2s" }}
                />

                {/* Inner dot */}
                <circle cx={loc.x} cy={loc.y} r={checked ? 4 : 3}
                  fill={checked ? "#07101f" : color} />

                {/* Check mark for visited */}
                {checked && (
                  <motion.text
                    x={loc.x} y={loc.y + 5}
                    textAnchor="middle" fontSize="11"
                    fill="#07101f"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ fontWeight: 700 }}
                  >✓</motion.text>
                )}

                {/* Tooltip label */}
                <AnimatePresence>
                  {(hovered || checked) && (
                    <motion.g
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.15 }}
                    >
                      <rect
                        x={loc.x - 52} y={loc.y - 38}
                        width={104} height={22} rx={5}
                        fill="rgba(7,16,31,0.92)"
                        stroke={`${color}55`} strokeWidth="1"
                      />
                      <text x={loc.x} y={loc.y - 22} textAnchor="middle"
                        fontSize="9.5" fill={color}
                        style={{ fontFamily: "'Cinzel', serif", letterSpacing: "0.03em" }}>
                        {loc.name}
                      </text>
                    </motion.g>
                  )}
                </AnimatePresence>
              </g>
            );
          })}

          {/* ── Compass rose ── */}
          <g transform="translate(735, 540)">
            <circle cx="0" cy="0" r="22" fill="rgba(7,16,31,0.8)" stroke="rgba(245,197,24,0.25)" strokeWidth="1" />
            <text x="0" y="-10" textAnchor="middle" fontSize="11" fill="#f5c518" style={{ fontFamily: "'Cinzel', serif" }}>N</text>
            <line x1="0" y1="-6" x2="0" y2="8" stroke="rgba(245,197,24,0.4)" strokeWidth="1" />
            <line x1="-6" y1="0" x2="6" y2="0" stroke="rgba(245,197,24,0.25)" strokeWidth="1" />
          </g>

          {/* ── Scale bar ── */}
          <g transform="translate(50, 562)">
            <rect x="0" y="0" width="80" height="4" rx="2" fill="rgba(245,197,24,0.3)" />
            <rect x="0" y="0" width="40" height="4" rx="2" fill="rgba(245,197,24,0.7)" />
            <text x="0" y="-4" fontSize="8" fill="rgba(245,197,24,0.5)" style={{ fontFamily: "'Lato', sans-serif" }}>0</text>
            <text x="40" y="-4" fontSize="8" fill="rgba(245,197,24,0.5)" style={{ fontFamily: "'Lato', sans-serif" }}>250m</text>
            <text x="80" y="-4" fontSize="8" fill="rgba(245,197,24,0.5)" style={{ fontFamily: "'Lato', sans-serif" }}>500m</text>
          </g>

          {/* ── ZJU watermark ── */}
          <text x="400" y="300" textAnchor="middle" fontSize="180" fill="rgba(0,48,135,0.04)"
            style={{ fontFamily: "'Cinzel', serif", fontWeight: 700, userSelect: "none" }}>
            浙大
          </text>
        </svg>
      </motion.div>

      {/* Zoom controls */}
      <div className="absolute bottom-16 right-4 flex flex-col gap-1.5">
        {[
          { label: "+", action: () => setMapScale((s) => Math.min(3, s + 0.2)) },
          { label: "−", action: () => setMapScale((s) => Math.max(0.5, s - 0.2)) },
          { label: "⌖", action: () => { setMapScale(1); setMapOffset({ x: 0, y: 0 }); } },
        ].map(({ label, action }) => (
          <button
            key={label}
            onClick={action}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-sm transition-all active:scale-90"
            style={{
              background: "rgba(13,26,48,0.9)",
              border: "1px solid rgba(245,197,24,0.2)",
              color: "#e8dfc8",
              fontFamily: "'Cinzel', serif",
              backdropFilter: "blur(8px)",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
