import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, ArrowRight, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { api } from '../api/client';

export const UniversalProblemSelector: React.FC = () => {
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'student' | 'legal' | 'public'>('all');
  const [classification, setClassification] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleClassify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() && selectedCategory === 'all') return;

    setLoading(true);
    try {
      const res = await api.post('/search/classify-problem', {
        description,
        selectedCategory
      });
      if (res.data?.success) {
        setClassification(res.data);
      }
    } catch (err) {
      console.error('Classification error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigate = () => {
    if (classification?.destination) {
      navigate(classification.destination);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-2xl mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold uppercase tracking-wider mb-3">
          <Compass className="w-3.5 h-3.5" />
          Universal Problem Navigator
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
          What problem are you facing today?
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mt-1.5">
          Describe your challenge in everyday words. Our transparent rule-based navigator will connect you to the right solution module immediately.
        </p>
      </div>

      <form onSubmit={handleClassify} className="space-y-4">
        {/* Category quick filters */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="text-slate-400">Focus area (optional):</span>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg border transition-colors ${
              selectedCategory === 'all'
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Any Category
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('student')}
            className={`px-3 py-1.5 rounded-lg border transition-colors ${
              selectedCategory === 'student'
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Student & Career
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('legal')}
            className={`px-3 py-1.5 rounded-lg border transition-colors ${
              selectedCategory === 'legal'
                ? 'bg-navy-800 text-white border-navy-800'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Legal & Consumer
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('public')}
            className={`px-3 py-1.5 rounded-lg border transition-colors ${
              selectedCategory === 'public'
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Public Civic Issue
          </button>
        </div>

        {/* Input and button */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., 'Looking for engineering scholarships', 'Landlord kept deposit', or 'Pothole on 5th main'"
            className="flex-1 px-4 py-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-slate-800 placeholder:text-slate-400 bg-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition-all shadow-md flex items-center justify-center gap-2 shrink-0 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-teal-400" />
                Analyzing...
              </>
            ) : (
              <>
                Find My Solution
                <ArrowRight className="w-4 h-4 text-teal-400" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Classification Result Card */}
      {classification && (
        <div className="mt-6 p-5 rounded-2xl bg-slate-50 border border-slate-200 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-700 bg-teal-100/70 px-2.5 py-0.5 rounded-md">
                  {classification.category}
                </span>
                <span className="text-xs text-slate-400">•</span>
                <span className="text-xs font-semibold text-slate-700">{classification.subcategory}</span>
              </div>
              <p className="text-sm text-slate-600 mt-1.5 max-w-xl">
                {classification.reasoning}
              </p>
            </div>

            <button
              onClick={handleNavigate}
              className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
            >
              Open {classification.subcategory}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
