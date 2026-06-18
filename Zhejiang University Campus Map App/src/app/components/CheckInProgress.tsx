import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { TOTAL_CHECKINS_FOR_REWARD } from "./campusData";

interface Props {
  checkedInCount: number;
  onViewReward: () => void;
}

export function CheckInProgress({ checkedInCount, onViewReward }: Props) {
  const pct = Math.min(1, checkedInCount / TOTAL_CHECKINS_FOR_REWARD);
  const complete = checkedInCount >= TOTAL_CHECKINS_FOR_REWARD;

  return (
    <div className="px-4 py-3 flex items-center gap-3">
      {/* Progress dots */}
      <div className="flex items-center gap-1.5">
        {Array.from({ length: TOTAL_CHECKINS_FOR_REWARD }).map((_, i) => (
          <motion.div
            key={i}
            className="rounded-full"
            style={{
              width: i < checkedInCount ? 10 : 7,
              height: i < checkedInCount ? 10 : 7,
              background: i < checkedInCount
                ? "linear-gradient(135deg, #f5c518 0%, #e8a800 100%)"
                : "rgba(245,197,24,0.15)",
              border: i < checkedInCount ? "none" : "1px solid rgba(245,197,24,0.25)",
              boxShadow: i < checkedInCount ? "0 0 6px rgba(245,197,24,0.6)" : "none",
            }}
            animate={i < checkedInCount ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.4 }}
          />
        ))}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        {complete ? (
          <p className="text-xs truncate" style={{ color: "#f5c518", fontFamily: "'Cinzel', serif", letterSpacing: "0.06em" }}>
            All 7 visited!
          </p>
        ) : (
          <p className="text-xs truncate" style={{ color: "#7a9abf", fontFamily: "'Lato', sans-serif" }}>
            <span style={{ color: "#f5c518" }}>{checkedInCount}</span>/{TOTAL_CHECKINS_FOR_REWARD} locations visited
          </p>
        )}
      </div>

      {/* Reward button */}
      {complete && (
        <motion.button
          onClick={onViewReward}
          className="shrink-0 px-3 py-1.5 rounded-xl flex items-center gap-1.5 active:scale-95 transition-all"
          style={{
            background: "linear-gradient(135deg, #f5c518 0%, #e8a800 100%)",
            color: "#07101f",
            fontFamily: "'Cinzel', serif",
            fontSize: 11,
            boxShadow: "0 2px 12px rgba(245,197,24,0.45)",
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <Sparkles size={12} />
          Get Pass
        </motion.button>
      )}
    </div>
  );
}
