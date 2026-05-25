/**
 * Upload Page
 * Drag-and-drop PDF upload with progress feedback and analysis trigger
 */

import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import toast from "react-hot-toast";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // ── File Selection ──────────────────────────────────────────────────────────

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      toast.error("Only PDF files are supported");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      toast.error("File size must be under 5MB");
      return;
    }

    setFile(selectedFile);
  };

  // ── Drag & Drop Handlers ────────────────────────────────────────────────────

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    handleFileSelect(dropped);
  };

  // ── Upload & Analyze ────────────────────────────────────────────────────────

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a PDF file first");
      return;
    }

    setUploading(true);
    setProgress(0);

    // Use FormData to send the file as multipart/form-data
    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await api.post("/resume/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        // Track upload progress
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percent);
        },
      });

      toast.success("Resume analyzed successfully!");
      // Navigate to the result page with the new resume ID
      navigate(`/result/${res.data.resume.id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed. Please try again.");
      setUploading(false);
      setProgress(0);
    }
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* Page Header */}
      <div className="text-center mb-10 animate-fade-in">
        <h1 className="text-3xl font-bold text-white mb-2">
          Analyze Your <span className="gradient-text">Resume</span>
        </h1>
        <p className="text-slate-400">
          Upload your PDF resume and get an instant ATS score, skill analysis, and improvement tips.
        </p>
      </div>

      {/* Upload Area */}
      <div className="glass-card p-8 animate-slide-up">
        {/* Drag & Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !file && fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${
            dragging
              ? "border-violet-500 bg-violet-500/10"
              : file
              ? "border-emerald-500/50 bg-emerald-500/5 cursor-default"
              : "border-white/10 hover:border-violet-500/50 hover:bg-violet-500/5"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files[0])}
          />

          {file ? (
            /* File selected state */
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold">{file.name}</p>
                <p className="text-slate-400 text-sm mt-0.5">{formatSize(file.size)}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                className="text-xs text-slate-500 hover:text-red-400 transition-colors mt-1"
              >
                Remove file
              </button>
            </div>
          ) : (
            /* Empty state */
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div>
                <p className="text-white font-medium">
                  {dragging ? "Drop your PDF here" : "Drag & drop your resume"}
                </p>
                <p className="text-slate-400 text-sm mt-1">
                  or <span className="text-violet-400">click to browse</span>
                </p>
              </div>
              <p className="text-xs text-slate-500">PDF only · Max 5MB</p>
            </div>
          )}
        </div>

        {/* Upload Progress */}
        {uploading && (
          <div className="mt-6">
            <div className="flex justify-between text-xs text-slate-400 mb-2">
              <span>
                {progress < 100 ? "Uploading..." : "Analyzing resume..."}
              </span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 bg-dark-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-600 to-blue-500 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            {progress === 100 && (
              <p className="text-xs text-slate-400 mt-2 text-center animate-pulse">
                Extracting text and running analysis...
              </p>
            )}
          </div>
        )}

        {/* Analyze Button */}
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="w-full mt-6 py-3.5 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold rounded-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
        >
          {uploading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Analyze Resume
            </>
          )}
        </button>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          { icon: "🎯", label: "ATS Score", desc: "Compatibility rating" },
          { icon: "🔍", label: "Skill Analysis", desc: "Detected & missing" },
          { icon: "💡", label: "Suggestions", desc: "Improvement tips" },
        ].map((item) => (
          <div key={item.label} className="glass-card p-4 text-center">
            <div className="text-2xl mb-1">{item.icon}</div>
            <p className="text-xs font-medium text-white">{item.label}</p>
            <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
