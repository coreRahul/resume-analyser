/**
 * Result Page
 * Displays the full analysis result for a single resume
 */

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../utils/api";
import ScoreRing from "../components/ScoreRing";
import SkillBadge from "../components/SkillBadge";
import toast from "react-hot-toast";

export default function ResultPage() {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await api.get(`/resume/${id}`);
        setResume(res.data.resume);
      } catch (err) {
        toast.error("Failed to load analysis");
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400 text-sm">Loading analysis...</p>
        </div>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400">Resume not found.</p>
          <Link to="/dashboard" className="text-violet-400 text-sm mt-2 block">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const date = new Date(resume.createdAt).toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Back button */}
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Dashboard
      </Link>

      {/* Header */}
      <div className="glass-card p-6 mb-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-white">{resume.fileName}</h1>
            <p className="text-slate-400 text-sm mt-1">{date}</p>
          </div>
          <Link
            to="/upload"
            className="px-4 py-2 bg-violet-600/20 hover:bg-violet-600/30 text-violet-300 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
          >
            + Analyze New Resume
          </Link>
        </div>
      </div>

      {/* Score + Feedback Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
        {/* ATS Score Ring */}
        <div className="glass-card p-6 flex items-center justify-center animate-slide-up">
          <ScoreRing score={resume.atsScore} size={150} />
        </div>

        {/* Feedback */}
        <div className="sm:col-span-2 glass-card p-6 animate-slide-up">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
            AI Feedback
          </h2>
          <p className="text-slate-200 leading-relaxed">{resume.feedback}</p>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3 mt-5">
            <div className="bg-dark-700 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-violet-400">{resume.detectedSkills?.length || 0}</p>
              <p className="text-xs text-slate-500 mt-0.5">Skills Found</p>
            </div>
            <div className="bg-dark-700 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-red-400">{resume.missingSkills?.length || 0}</p>
              <p className="text-xs text-slate-500 mt-0.5">Missing Skills</p>
            </div>
            <div className="bg-dark-700 rounded-xl p-3 text-center">
              <p className="text-xl font-bold text-blue-400">{resume.keywords?.length || 0}</p>
              <p className="text-xs text-slate-500 mt-0.5">Keywords</p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        {/* Detected Skills */}
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-violet-500" />
            <h2 className="text-sm font-semibold text-white">Detected Skills</h2>
            <span className="ml-auto text-xs text-slate-500 bg-dark-700 px-2 py-0.5 rounded-full">
              {resume.detectedSkills?.length}
            </span>
          </div>
          {resume.detectedSkills?.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {resume.detectedSkills.map((skill) => (
                <SkillBadge key={skill} skill={skill} variant="detected" />
              ))}
            </div>
          ) : (
            <p className="text-slate-500 text-sm">No skills detected</p>
          )}
        </div>

        {/* Missing Skills */}
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <h2 className="text-sm font-semibold text-white">Suggested Skills to Add</h2>
            <span className="ml-auto text-xs text-slate-500 bg-dark-700 px-2 py-0.5 rounded-full">
              {resume.missingSkills?.length}
            </span>
          </div>
          {resume.missingSkills?.length > 0 ? (
            <>
              <div className="flex flex-wrap gap-2">
                {resume.missingSkills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} variant="missing" />
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-3">
                Adding these skills can significantly improve your ATS score.
              </p>
            </>
          ) : (
            <p className="text-slate-500 text-sm">Great! No critical skills missing.</p>
          )}
        </div>
      </div>

      {/* Keywords */}
      <div className="glass-card p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <h2 className="text-sm font-semibold text-white">Top Keywords</h2>
          <span className="ml-auto text-xs text-slate-500 bg-dark-700 px-2 py-0.5 rounded-full">
            {resume.keywords?.length}
          </span>
        </div>
        {resume.keywords?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {resume.keywords.map((kw) => (
              <SkillBadge key={kw} skill={kw} variant="keyword" />
            ))}
          </div>
        ) : (
          <p className="text-slate-500 text-sm">No keywords extracted</p>
        )}
      </div>
    </div>
  );
}
