/* MARKER-MAKE-KIT-INVOKED */
import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin, Compass } from "lucide-react";
import { CampusMap } from "./components/CampusMap";
import { LocationModal } from "./components/LocationModal";
import { DigitalPublication } from "./components/DigitalPublication";
import { CheckInProgress } from "./components/CheckInProgress";
import { CAMPUS_LOCATIONS, TOTAL_CHECKINS_FOR_REWARD } from "./components/campusData";
import type { CampusLocation } from "./components/campusData";

function useConfetti() {
  const fire = useCallback(() => {
    import("canvas-confetti").then(({ default: confetti }) => {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 },
        colors: ["#f5c518", "#e8a800", "#ffffff", "#003087"] });
    });
  }, []);
  return fire;
}

export default function App() {
  const [checkedIn, setCheckedIn] = useState<Set<string>>(new Set());
  const [selectedLocation, setSelectedLocation] = useState<CampusLocation | null>(null);
  const [showPublication, setShowPublication] = useState(false);
  const [justCheckedIn, setJustCheckedIn] = useState<string | null>(null);
  const fireConfetti = useConfetti();

  const handleCheckIn = useCallback((id: string) => {
    setCheckedIn((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setJustCheckedIn(id);
    setTimeout(() => setJustCheckedIn(null), 3000);
    fireConfetti();
    setTimeout(() => setSelectedLocation(null), 400);
  }, [fireConfetti]);

  const handleReset = () => {
    setCheckedIn(new Set());
    setShowPublication(false);
  };

  const complete = checkedIn.size >= TOTAL_CHECKINS_FOR_REWARD;

  return (
    <div className="size-full flex flex-col overflow-hidden" style={{ background: "#07101f", fontFamily: "'Lato', sans-serif" }}>
      <AnimatePresence mode="wait">
        {showPublication ? (
          <motion.div key="pub" className="size-full overflow-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <DigitalPublication
              locations={CAMPUS_LOCATIONS.filter((l) => checkedIn.has(l.id))}
              onReset={handleReset}
            />
          </motion.div>
        ) : (
          <motion.div key="map" className="size-full flex flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Header */}
            <div className="shrink-0 px-4 pt-4 pb-2 flex items-center justify-between"
              style={{ background: "linear-gradient(to bottom, rgba(7,16,31,0.98) 80%, transparent)", zIndex: 20, position: "relative" }}>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 flex items-center justify-center rounded-xl"
                  style={{ background: "linear-gradient(135deg, #003087 0%, #001850 100%)", border: "1px solid rgba(245,197,24,0.3)" }}>
                  <Compass size={18} style={{ color: "#f5c518" }} />
                </div>
                <div>
                  <p className="leading-none" style={{ color: "#f5c518", fontFamily: "'Cinzel', serif", fontSize: 13, letterSpacing: "0.08em" }}>
                    ZHEJIANG UNIVERSITY
                  </p>
                  <p className="leading-none mt-0.5" style={{ color: "#7a9abf", fontFamily: "'Lato', sans-serif", fontSize: 10 }}>
                    Zijingang Campus Explorer
                  </p>
                </div>
              </div>

              {/* Visit count chip */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                style={{ background: "rgba(13,26,48,0.9)", border: "1px solid rgba(245,197,24,0.2)" }}>
                <MapPin size={12} style={{ color: "#f5c518" }} />
                <span style={{ color: "#e8dfc8", fontFamily: "'Cinzel', serif", fontSize: 12 }}>
                  {checkedIn.size}<span style={{ color: "#7a9abf" }}>/7</span>
                </span>
              </div>
            </div>

            {/* Progress bar strip */}
            <div className="shrink-0 px-4 pb-2" style={{ position: "relative", zIndex: 20 }}>
              <div className="w-full rounded-full overflow-hidden" style={{ height: 3, background: "rgba(245,197,24,0.1)" }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(to right, #003087, #f5c518)", boxShadow: "0 0 8px rgba(245,197,24,0.4)" }}
                  animate={{ width: `${(checkedIn.size / TOTAL_CHECKINS_FOR_REWARD) * 100}%` }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                />
              </div>
            </div>

            {/* Map */}
            <div className="flex-1 relative overflow-hidden">
              <CampusMap
                locations={CAMPUS_LOCATIONS}
                checkedIn={checkedIn}
                onSelectLocation={setSelectedLocation}
              />

              {/* Legend */}
              <div className="absolute top-3 right-3 px-3 py-2 rounded-xl"
                style={{ background: "rgba(7,16,31,0.85)", border: "1px solid rgba(245,197,24,0.12)", backdropFilter: "blur(8px)" }}>
                {[
                  { label: "Academic", color: "#4a9eff" },
                  { label: "Nature", color: "#4caf7d" },
                  { label: "Landmark", color: "#f5c518" },
                  { label: "Cultural", color: "#c084fc" },
                  { label: "Sports", color: "#fb923c" },
                ].map(({ label, color }) => (
                  <div key={label} className="flex items-center gap-1.5 mb-1 last:mb-0">
                    <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                    <span style={{ color: "#7a9abf", fontFamily: "'Lato', sans-serif", fontSize: 10 }}>{label}</span>
                  </div>
                ))}
              </div>

              {/* Check-in toast */}
              <AnimatePresence>
                {justCheckedIn && (
                  <motion.div
                    className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-2xl flex items-center gap-2"
                    style={{
                      background: "linear-gradient(135deg, rgba(76,175,125,0.95) 0%, rgba(40,120,80,0.95) 100%)",
                      border: "1px solid rgba(76,175,125,0.5)",
                      boxShadow: "0 4px 20px rgba(76,175,125,0.3)",
                      backdropFilter: "blur(8px)",
                      whiteSpace: "nowrap",
                    }}
                    initial={{ y: -20, opacity: 0, scale: 0.9 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: -20, opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  >
                    <span style={{ color: "#ffffff", fontFamily: "'Cinzel', serif", fontSize: 13 }}>✓ Checked in!</span>
                    <span style={{ color: "rgba(255,255,255,0.75)", fontFamily: "'Lato', sans-serif", fontSize: 12 }}>
                      {CAMPUS_LOCATIONS.find(l => l.id === justCheckedIn)?.nameZh}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Completion overlay */}
              <AnimatePresence>
                {complete && !showPublication && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ zIndex: 30, background: "rgba(7,16,31,0.6)", backdropFilter: "blur(4px)" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      className="mx-6 px-6 py-6 rounded-3xl text-center"
                      style={{
                        background: "linear-gradient(160deg, rgba(0,48,135,0.97) 0%, rgba(7,16,31,0.99) 100%)",
                        border: "1px solid rgba(245,197,24,0.4)",
                        boxShadow: "0 0 60px rgba(245,197,24,0.18)",
                        maxWidth: 340,
                        width: "100%",
                      }}
                      initial={{ scale: 0.8, y: 40, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      exit={{ scale: 0.8, y: 40, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 250, damping: 28 }}
                    >
                      <div className="text-5xl mb-4">🎓</div>
                      <h2 style={{ color: "#f5c518", fontFamily: "'Cinzel', serif", fontSize: 22, lineHeight: 1.2 }}>
                        Campus Conquered!
                      </h2>
                      <p className="mt-2 mb-5" style={{ color: "#7a9abf", fontFamily: "'Lato', sans-serif", fontSize: 13, lineHeight: 1.6 }}>
                        You've visited all 7 landmark locations.<br />Your digital campus pass is ready.
                      </p>
                      <button
                        onClick={() => setShowPublication(true)}
                        className="px-6 py-3.5 rounded-2xl w-full active:scale-95 transition-all"
                        style={{
                          background: "linear-gradient(135deg, #f5c518 0%, #e8a800 100%)",
                          color: "#07101f",
                          fontFamily: "'Cinzel', serif",
                          fontSize: 14,
                          boxShadow: "0 4px 24px rgba(245,197,24,0.45)",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        View Your Campus Pass →
                      </button>
                      <button
                        onClick={() => setShowPublication(false)}
                        className="mt-2 px-4 py-2 w-full rounded-xl active:scale-95 transition-all"
                        style={{ color: "#7a9abf", fontFamily: "'Lato', sans-serif", fontSize: 12, background: "transparent", border: "none", cursor: "pointer" }}
                      >
                        Continue Exploring
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom check-in progress */}
            <div className="shrink-0" style={{ background: "rgba(7,16,31,0.95)", borderTop: "1px solid rgba(245,197,24,0.1)", position: "relative", zIndex: 20 }}>
              <CheckInProgress
                checkedInCount={checkedIn.size}
                onViewReward={() => setShowPublication(true)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Location modal */}
      <LocationModal
        location={selectedLocation}
        isCheckedIn={selectedLocation ? checkedIn.has(selectedLocation.id) : false}
        onClose={() => setSelectedLocation(null)}
        onCheckIn={handleCheckIn}
      />
    </div>
  );
}
