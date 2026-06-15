import React, { useState } from "react";
import { UserSession } from "../types";
import { Award, BookOpen, Star, Copy, Check, ShieldAlert, Edit2, CheckCircle } from "lucide-react";

interface StudentProfileProps {
  session: UserSession;
  onUpdateSession: (updated: Partial<UserSession>) => void;
  onRemoveSavedFormula: (formula: string) => void;
}

export default function StudentProfileView({
  session,
  onUpdateSession,
  onRemoveSavedFormula,
}: StudentProfileProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(session.username);
  const [copiedFormula, setCopiedFormula] = useState<string | null>(null);

  const getRank = (xp: number) => {
    if (xp < 100) return { title: "Apprentice Tinkerer", badge: "bg-stone-100 text-stone-700" };
    if (xp < 300) return { title: "Circuit Cadet", badge: "bg-blue-100 text-blue-700" };
    if (xp < 600) return { title: "Structural Inspector", badge: "bg-emerald-100 text-emerald-700" };
    if (xp < 1000) return { title: "Algorithm Architect", badge: "bg-purple-100 text-purple-700" };
    return { title: "Engineering Sage 🎓", badge: "bg-amber-100 text-amber-800 font-bold border border-amber-300" };
  };

  const rankInfo = getRank(session.xpPoints);

  const handleSaveName = () => {
    if (tempName.trim()) {
      onUpdateSession({ username: tempName.trim() });
      setIsEditingName(false);
    }
  };

  const handleCopy = (formulaText: string) => {
    navigator.clipboard.writeText(formulaText);
    setCopiedFormula(formulaText);
    setTimeout(() => setCopiedFormula(null), 2000);
  };

  return (
    <div id="student-profile-panel" className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-color)] p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-[var(--border-color)] gap-4">
        {/* User Card info */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-stone-800 to-indigo-900 text-white flex items-center justify-center font-bold text-xl uppercase shadow-sm">
            {session.username.slice(0, 2)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              {isEditingName ? (
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] px-2 py-0.5 rounded text-sm font-medium focus:ring-1 focus:ring-stone-400 outline-none w-36"
                    maxLength={16}
                    id="profile-name-input"
                  />
                  <button
                    onClick={handleSaveName}
                    className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                    title="Save Name"
                    id="save-name-btn"
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 group">
                  <h3 className="font-semibold text-lg text-[var(--text-primary)]">{session.username}</h3>
                  <button
                    onClick={() => {
                      setTempName(session.username);
                      setIsEditingName(true);
                    }}
                    className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-300 p-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Rename Profile"
                    id="edit-name-btn"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${rankInfo.badge}`}>
                {rankInfo.title}
              </span>
            </div>
          </div>
        </div>

        {/* Action summaries */}
        <div className="flex gap-4">
          <div className="flex flex-col text-center bg-[var(--bg-secondary)] rounded-xl px-4 py-2 border border-[var(--border-color)]">
            <span className="text-xs text-[var(--text-secondary)] font-medium">Earned Experience</span>
            <div className="flex items-center gap-1 font-bold text-[var(--text-primary)] text-lg justify-center mt-0.5">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{session.xpPoints} XP</span>
            </div>
          </div>
          <div className="flex flex-col text-center bg-[var(--bg-secondary)] rounded-xl px-4 py-2 border border-[var(--border-color)]">
            <span className="text-xs text-[var(--text-secondary)] font-medium">Solves Completed</span>
            <div className="flex items-center gap-1 font-bold text-[var(--text-primary)] text-lg justify-center mt-0.5">
              <Award className="w-4 h-4 text-indigo-500" />
              <span>{session.completedQuizzes}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bookmarked formulas */}
      <div className="mt-5">
        <h4 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-1.5 mb-3">
          <BookOpen className="w-4 h-4 text-[var(--text-secondary)]" />
          <span>My Formulas Companion ({session.savedFormulas.length})</span>
        </h4>

        {session.savedFormulas.length === 0 ? (
          <div className="text-center py-6 px-4 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-color)]">
            <ShieldAlert className="w-5 h-5 text-stone-400 mx-auto mb-1.5" />
            <p className="text-xs text-[var(--text-secondary)]">
              No formulas saved yet. Ask a question and click <span className="font-semibold text-[var(--text-primary)]">“Bookmark Formula”</span> to build your cheat sheet!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto scrollbar-thin">
            {session.savedFormulas.map((formula, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-color)] text-xs hover:border-stone-400 transition-colors"
              >
                <div className="overflow-x-auto truncate font-mono text-[var(--text-primary)] mr-2 bg-[var(--bg-card)] px-2 py-1 rounded border border-[var(--border-color)]">
                  {formula}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => handleCopy(formula)}
                    className="p-1 text-stone-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-[var(--bg-card)] rounded transition-colors"
                    title="Copy LaTeX formula"
                    id={`copy-f-${idx}`}
                  >
                    {copiedFormula === formula ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    onClick={() => onRemoveSavedFormula(formula)}
                    className="text-stone-400 hover:text-rose-600 p-1 rounded hover:bg-[var(--bg-card)] text-xs transition-colors"
                    title="Remove Formula"
                    id={`remove-f-${idx}`}
                  >
                    &times;
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
