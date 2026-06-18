import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MapPin, Clock, Star, CheckCircle2, Sparkles } from "lucide-react";
import type { CampusLocation } from "./campusData";

const CATEGORY_COLORS: Record<string, string> = {
  academic: "#4a9eff",
  landmark: "#f5c518",
  nature: "#4caf7d",
  cultural: "#c084fc",
  sports: "#fb923c",
};

const CATEGORY_LABELS: Record<string, string> = {
  academic: "Academic",
  landmark: "Landmark",
  nature: "Nature",
  cultural: "Cultural",
  sports: "Sports",
};

const LOCATION_IMAGES: Record<string, string> = {
  "main-gate": "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=400&fit=crop&auto=format",
  "qizhen-lake": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop&auto=format",
  "library": "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop&auto=format",
  "mengminwei": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=400&fit=crop&auto=format",
  "sports-center": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop&auto=format",
  "yuanzheng-hall": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=400&fit=crop&auto=format",
  "life-sciences": "https://images.unsplash.com/photo-1532094349884-543559921517?w=800&h=400&fit=crop&auto=format",
};

interface Props {
  location: CampusLocation | null;
  isCheckedIn: boolean;
  onClose: () => void;
  onCheckIn: (id: string) => void;
}

export function LocationModal({ location, isCheckedIn, onClose, onCheckIn }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {location && (
        <motion.div
          ref={overlayRef}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
          style={{ background: "rgba(4, 10, 22, 0.85)", backdropFilter: "blur(8px)" }}
        >
          <motion.div
            className="relative w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden"
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            style={{ background: "linear-gradient(160deg, #0d1a30 0%, #07101f 100%)", border: "1px solid rgba(245,197,24,0.18)" }}
          >
            {/* Hero image */}
            <div className="relative w-full overflow-hidden" style={{ height: 200 }}>
              <img
                src={LOCATION_IMAGES[location.id]}
                alt={location.name}
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.75) saturate(0.9)" }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(7,16,31,0.2) 0%, rgba(7,16,31,0.85) 100%)" }} />

              {/* Category badge */}
              <div
                className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs tracking-widest uppercase"
                style={{
                  background: `${CATEGORY_COLORS[location.category]}22`,
                  border: `1px solid ${CATEGORY_COLORS[location.category]}55`,
                  color: CATEGORY_COLORS[location.category],
                  fontFamily: "'Lato', sans-serif",
                }}
              >
                {CATEGORY_LABELS[location.category]}
              </div>

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full transition-all"
                style={{ background: "rgba(7,16,31,0.7)", border: "1px solid rgba(245,197,24,0.25)", color: "#e8dfc8" }}
              >
                <X size={16} />
              </button>

              {/* Title overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-end gap-3">
                  <div>
                    <p className="text-xs mb-0.5 tracking-widest" style={{ color: "#f5c518", fontFamily: "'Lato', sans-serif" }}>
                      {location.nameZh}
                    </p>
                    <h2 className="leading-tight" style={{ color: "#e8dfc8", fontFamily: "'Cinzel', serif" }}>
                      {location.name}
                    </h2>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-4">
              {/* Short description */}
              <p className="leading-relaxed" style={{ color: "#b8cfdf", fontFamily: "'Lato', sans-serif", fontSize: 14 }}>
                {location.description}
              </p>

              {/* Details */}
              <div className="rounded-xl p-4" style={{ background: "rgba(245,197,24,0.05)", border: "1px solid rgba(245,197,24,0.1)" }}>
                <p className="leading-relaxed" style={{ color: "#9ab8d0", fontFamily: "'Lato', sans-serif", fontSize: 13 }}>
                  {location.details}
                </p>
              </div>

              {/* Meta row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-start gap-2">
                  <Clock size={14} className="mt-0.5 shrink-0" style={{ color: "#7a9abf" }} />
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: "#7a9abf", fontFamily: "'Lato', sans-serif" }}>Hours</p>
                    <p className="text-xs leading-snug" style={{ color: "#b8cfdf", fontFamily: "'Lato', sans-serif" }}>{location.hours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 shrink-0" style={{ color: "#7a9abf" }} />
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: "#7a9abf", fontFamily: "'Lato', sans-serif" }}>Established</p>
                    <p className="text-xs" style={{ color: "#b8cfdf", fontFamily: "'Lato', sans-serif" }}>{location.established}</p>
                  </div>
                </div>
              </div>

              {/* Fun fact */}
              <div className="flex items-start gap-3 rounded-xl p-3" style={{ background: "rgba(80,120,200,0.1)", border: "1px solid rgba(80,120,200,0.2)" }}>
                <Star size={14} className="mt-0.5 shrink-0" style={{ color: "#f5c518" }} />
                <p className="text-xs leading-snug" style={{ color: "#9ab8d0", fontFamily: "'Lato', sans-serif" }}>
                  <span style={{ color: "#f5c518" }}>Did you know? </span>
                  {location.fact}
                </p>
              </div>

              {/* Check-in button */}
              <button
                onClick={() => !isCheckedIn && onCheckIn(location.id)}
                className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-2.5 transition-all active:scale-95"
                style={
                  isCheckedIn
                    ? {
                        background: "rgba(76,175,125,0.15)",
                        border: "1px solid rgba(76,175,125,0.4)",
                        color: "#4caf7d",
                        cursor: "default",
                      }
                    : {
                        background: "linear-gradient(135deg, #f5c518 0%, #e8a800 100%)",
                        border: "none",
                        color: "#07101f",
                        cursor: "pointer",
                        boxShadow: "0 4px 20px rgba(245,197,24,0.35)",
                      }
                }
              >
                {isCheckedIn ? (
                  <>
                    <CheckCircle2 size={18} />
                    <span style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: "0.05em" }}>Visited</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    <span style={{ fontFamily: "'Cinzel', serif", fontSize: 14, letterSpacing: "0.05em" }}>Check In Here</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
