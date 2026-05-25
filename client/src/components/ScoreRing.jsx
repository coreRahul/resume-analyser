/**
 * ScoreRing Component
 * Displays the ATS score as an animated circular progress ring
 */

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

// Returns color based on score range
const getScoreColor = (score) => {
  if (score >= 80) return "#10b981"; // Green — excellent
  if (score >= 60) return "#3b82f6"; // Blue — good
  if (score >= 40) return "#f59e0b"; // Amber — average
  return "#ef4444";                  // Red — poor
};

const getScoreLabel = (score) => {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Average";
  return "Needs Work";
};

export default function ScoreRing({ score, size = 160 }) {
  const color = getScoreColor(score);

  return (
    <div className="flex flex-col items-center gap-3">
      <div style={{ width: size, height: size }}>
        <CircularProgressbar
          value={score}
          text={`${score}`}
          styles={buildStyles({
            // Animate the ring filling up
            pathTransitionDuration: 1.2,
            pathColor: color,
            textColor: color,
            trailColor: "#1a1a24",
            textSize: "22px",
          })}
        />
      </div>
      <div className="text-center">
        <p className="text-xs text-slate-500 uppercase tracking-wider">ATS Score</p>
        <p className="text-sm font-semibold mt-0.5" style={{ color }}>
          {getScoreLabel(score)}
        </p>
      </div>
    </div>
  );
}
