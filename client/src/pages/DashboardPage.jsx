/**
 * Dashboard Page
 * Shows user stats and history of all analyzed resumes
 */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import ResumeCard from "../components/ResumeCard";
import toast from "react-hot-toast";

export default function DashboardPage() {
  const { user } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all past resume analyses for this user
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get("/resume/history");
        setResumes(res.data.resumes);
      } catch (err) {
        toast.error("Failed to load resume history");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  // Delete a resume and remove it from the list
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this resume analysis?")) return;

    try {
      await api.delete(`/resume/${id}`);
      setResumes((prev) => prev.filter((r) => r._id !== id));
      toast.success("Resume deleted");
    } catch {
      toast.error("Failed to delete resume");
    }
  };

  // Calculate average ATS score
  const avgScore =
    resumes.length > 0
      ? Math.round(resumes.reduce((sum, r) => sum + r.atsScore, 0) / resumes.length)
      : 0;

  const bestScore = resumes.length > 0 ? Math.max(...resumes.map((r) => r.atsScore)) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Welcome Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-2xl font-bold text-white">
          Welcome back, <span className="gradient-text">{user?.name}</span> 👋
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Here's an overview of your resume analyses.
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Total Analyses",
            value: resumes.length,
            icon: "📄",
            color: "text-violet-400",
          },
          {
            label: "Average Score",
            value: `${avgScore}%`,
            icon: "📊",
            color: "text-blue-400",
          },
          {
            label: "Best Score",
            value: `${bestScore}%`,
            icon: "🏆",
            color: "text-emerald-400",
          },
          {
            label: "Skills Found",
            value: resumes.reduce((sum, r) => sum + (r.detectedSkills?.length || 0), 0),
            icon: "🔍",
            color: "text-amber-400",
          },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-5 animate-slide-up">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Resume History */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-white">Resume History</h2>
        <Link
          to="/upload"
          className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Analyze New Resume
        </Link>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card p-5 h-44 shimmer" />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && resumes.length === 0 && (
        <div className="glass-card p-12 text-center animate-fade-in">
          <div className="text-5xl mb-4">📋</div>
          <h3 className="text-lg font-semibold text-white mb-2">No resumes analyzed yet</h3>
          <p className="text-slate-400 text-sm mb-6">
            Upload your first resume to get an ATS score and skill analysis.
          </p>
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-medium rounded-xl transition-colors"
          >
            Upload Your Resume
          </Link>
        </div>
      )}

      {/* Resume Cards Grid */}
      {!loading && resumes.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumes.map((resume) => (
            <ResumeCard key={resume._id} resume={resume} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
