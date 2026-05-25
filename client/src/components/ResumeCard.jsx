/**
 * ResumeCard Component
 * Displays a summary card for a past resume analysis in the dashboard
 */

import { Link } from "react-router-dom";

const getScoreColor = (score) => {
  if (score >= 80) return "text-emerald-400";
  if (score >= 60) return "text-blue-400";
  if (score >= 40) return "text-amber-400";
  return "text-red-400";
};

const getScoreBg = (score) => {
  if (score >= 80) return "bg-emerald-500/10 border-emerald-500/20";
  if (score >= 60) return "bg-blue-500/10 border-blue-500/20";
  if (score >= 40) return "bg-amber-500/10 border-amber-500/20";
  return "bg-red-500/10 border-red-500/20";
};

export default function ResumeCard({ resume, onDelete }) {
  const date = new Date(resume.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="glass-card p-5 hover:border-violet-500/20 transition-all duration-200 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          {/* PDF icon */}
          <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{resume.fileName}</p>
            <p className="text-xs text-slate-500 mt-0.5">{date}</p>
          </div>
        </div>

        {/* ATS Score Badge */}
        <div className={`flex-shrink-0 px-3 py-1.5 rounded-lg border text-sm font-bold ${getScoreBg(resume.atsScore)} ${getScoreColor(resume.atsScore)}`}>
          {resume.atsScore}%
        </div>
      </div>

      {/* Skills preview */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {resume.detectedSkills?.slice(0, 4).map((skill) => (
          <span key={skill} className="px-2 py-0.5 bg-violet-600/10 text-violet-400 text-xs rounded-full border border-violet-500/20">
            {skill}
          </span>
        ))}
        {resume.detectedSkills?.length > 4 && (
          <span className="px-2 py-0.5 bg-white/5 text-slate-400 text-xs rounded-full">
            +{resume.detectedSkills.length - 4} more
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Link
          to={`/result/${resume._id}`}
          className="flex-1 text-center py-2 text-sm font-medium bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 rounded-lg transition-colors"
        >
          View Analysis
        </Link>
        <button
          onClick={() => onDelete(resume._id)}
          className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
          title="Delete"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
