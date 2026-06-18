import { motion } from "motion/react";
import { Award, Star, Download, RefreshCw } from "lucide-react";
import type { CampusLocation } from "./campusData";

const LOCATION_IMAGES: Record<string, string> = {
  "main-gate": "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop&auto=format",
  "qizhen-lake": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&auto=format",
  "library": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format",
  "mengminwei": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop&auto=format",
  "sports-center": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop&auto=format",
  "yuanzheng-hall": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop&auto=format",
  "life-sciences": "https://images.unsplash.com/photo-1532094349884-543559921517?w=400&h=300&fit=crop&auto=format",
};

const CATEGORY_COLORS: Record<string, string> = {
  academic: "#4a9eff",
  landmark: "#f5c518",
  nature: "#4caf7d",
  cultural: "#c084fc",
  sports: "#fb923c",
};

interface Props {
  locations: CampusLocation[];
  onReset: () => void;
}

export function DigitalPublication({ locations, onReset }: Props) {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <motion.div
      className="min-h-screen w-full overflow-y-auto"
      style={{ background: "linear-gradient(160deg, #07101f 0%, #0a1428 50%, #07101f 100%)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="relative overflow-hidden" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        {/* Background orb */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(245,197,24,0.08) 0%, transparent 70%)", filter: "blur(20px)" }} />

        <div className="relative z-10 text-center px-6 pt-12 pb-8">
          {/* Award badge */}
          <motion.div
            className="inline-flex flex-col items-center gap-4 mb-8"
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.2 }}
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #f5c518 0%, #e8a800 100%)",
                  boxShadow: "0 0 40px rgba(245,197,24,0.5), 0 0 80px rgba(245,197,24,0.2)",
                }}>
                <Award size={44} color="#07101f" />
              </div>
              {/* Stars */}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    top: "50%",
                    left: "50%",
                    transform: `rotate(${i * 51.4}deg) translate(48px) rotate(-${i * 51.4}deg)`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.06 }}
                >
                  <Star size={10} fill="#f5c518" color="#f5c518" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <p className="tracking-widest mb-2" style={{ color: "#f5c518", fontFamily: "'Cinzel', serif", fontSize: 11, letterSpacing: "0.2em" }}>
              ZHEJIANG UNIVERSITY
            </p>
            <h1 className="mb-2" style={{ color: "#e8dfc8", fontFamily: "'Cinzel', serif", fontSize: 28, lineHeight: 1.2 }}>
              Campus Explorer
            </h1>
            <h2 style={{ color: "#f5c518", fontFamily: "'Noto Serif SC', serif", fontSize: 22, fontWeight: 600 }}>
              探索者证书
            </h2>
          </motion.div>

          <motion.p
            className="mt-4 max-w-sm mx-auto leading-relaxed"
            style={{ color: "#7a9abf", fontFamily: "'Lato', sans-serif", fontSize: 13 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          >
            This certifies a complete exploration of Zhejiang University's Zijingang Campus on {today}.
          </motion.p>
        </div>

        {/* Divider */}
        <div className="mx-6 mb-8" style={{ height: 1, background: "linear-gradient(to right, transparent, rgba(245,197,24,0.3), transparent)" }} />
      </div>

      {/* Publication subtitle */}
      <div className="px-6 mb-6">
        <p style={{ color: "#f5c518", fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: "0.12em" }}>
          七处印记 · SEVEN IMPRESSIONS
        </p>
        <p className="mt-1" style={{ color: "#7a9abf", fontFamily: "'Lato', sans-serif", fontSize: 12 }}>
          A curated journey through the heart of ZJU
        </p>
      </div>

      {/* Location cards */}
      <div className="px-6 space-y-5 pb-32">
        {locations.map((loc, i) => (
          <motion.div
            key={loc.id}
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(245,197,24,0.12)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i + 0.5, type: "spring", stiffness: 180, damping: 24 }}
          >
            {/* Image strip */}
            <div className="relative" style={{ height: 140 }}>
              <img
                src={LOCATION_IMAGES[loc.id]}
                alt={loc.name}
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.65) saturate(0.8)" }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(7,16,31,0.85) 0%, rgba(7,16,31,0.3) 100%)" }} />

              {/* Number badge */}
              <div className="absolute top-4 left-4 w-8 h-8 flex items-center justify-center rounded-full"
                style={{ background: "linear-gradient(135deg, #f5c518 0%, #e8a800 100%)" }}>
                <span style={{ color: "#07101f", fontFamily: "'Cinzel', serif", fontSize: 13, fontWeight: 700 }}>{i + 1}</span>
              </div>

              {/* Category dot */}
              <div className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full"
                style={{ background: CATEGORY_COLORS[loc.category], boxShadow: `0 0 8px ${CATEGORY_COLORS[loc.category]}` }} />

              {/* Title overlay */}
              <div className="absolute bottom-4 left-4">
                <p className="text-xs mb-0.5" style={{ color: "#f5c518", fontFamily: "'Lato', sans-serif", letterSpacing: "0.08em" }}>
                  {loc.nameZh}
                </p>
                <h3 style={{ color: "#e8dfc8", fontFamily: "'Cinzel', serif", fontSize: 15 }}>{loc.name}</h3>
              </div>
            </div>

            {/* Text content */}
            <div className="p-4" style={{ background: "rgba(13,26,48,0.95)" }}>
              <p className="leading-relaxed mb-3" style={{ color: "#9ab8d0", fontFamily: "'Lato', sans-serif", fontSize: 12, lineHeight: 1.7 }}>
                {loc.description}
              </p>
              <div className="flex items-start gap-2 pt-3" style={{ borderTop: "1px solid rgba(245,197,24,0.08)" }}>
                <Star size={11} className="mt-0.5 shrink-0" style={{ color: "#f5c518" }} />
                <p style={{ color: "#6a8aaa", fontFamily: "'Lato', sans-serif", fontSize: 11, lineHeight: 1.6 }}>
                  {loc.fact}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer actions */}
      <div className="fixed bottom-0 left-0 right-0 px-6 pb-8 pt-4"
        style={{ background: "linear-gradient(to top, rgba(7,16,31,0.98) 70%, transparent)", backdropFilter: "blur(4px)" }}>
        <div className="flex gap-3 max-w-lg mx-auto">
          <button
            onClick={onReset}
            className="flex-1 py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
            style={{
              background: "rgba(26,46,80,0.8)",
              border: "1px solid rgba(245,197,24,0.2)",
              color: "#b8cfdf",
              fontFamily: "'Cinzel', serif",
              fontSize: 13,
            }}
          >
            <RefreshCw size={16} />
            Explore Again
          </button>
          <button
            className="flex-1 py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
            style={{
              background: "linear-gradient(135deg, #f5c518 0%, #e8a800 100%)",
              border: "none",
              color: "#07101f",
              fontFamily: "'Cinzel', serif",
              fontSize: 13,
              boxShadow: "0 4px 20px rgba(245,197,24,0.4)",
            }}
            onClick={() => window.print()}
          >
            <Download size={16} />
            Save Pass
          </button>
        </div>
      </div>
    </motion.div>
  );
}
