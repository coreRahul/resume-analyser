/**
 * SkillBadge Component
 * Renders a single skill tag with color variants
 */

export default function SkillBadge({ skill, variant = "detected" }) {
  const styles = {
    detected: "bg-violet-600/20 text-violet-300 border-violet-500/30",
    missing:  "bg-red-500/10 text-red-400 border-red-500/20",
    keyword:  "bg-blue-500/10 text-blue-400 border-blue-500/20",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${styles[variant]}`}
    >
      {variant === "missing" && <span className="mr-1">+</span>}
      {skill}
    </span>
  );
}
