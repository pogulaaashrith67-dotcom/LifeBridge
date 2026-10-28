import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, BookOpen, Scale, AlertTriangle, ExternalLink, Loader2 } from 'lucide-react';
import { api } from '../api/client';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults(null);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.get(`/search?q=${encodeURIComponent(query)}`);
        if (res.data?.success) {
          setResults(res.data.results);
        }
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (url: string) => {
    onClose();
    navigate(url);
  };

  const hasAnyResults = results && (
    results.scholarships?.length > 0 ||
    results.internships?.length > 0 ||
    results.legalTopics?.length > 0 ||
    results.publicReports?.length > 0 ||
    results.resources?.length > 0
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200">
        {/* Search header */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-teal-600 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search scholarships, legal advice, public reports, resources..."
            className="w-full text-base sm:text-lg bg-transparent border-0 outline-none placeholder:text-slate-400 text-slate-800"
            autoFocus
          />
          {loading && <Loader2 className="w-5 h-5 animate-spin text-teal-600 shrink-0" />}
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!query.trim() && (
            <div className="text-center py-8 text-slate-400">
              <p className="text-sm">Type keywords like "scholarship", "cyber fraud", "pothole", or "salary" to find solutions.</p>
            </div>
          )}

          {query.trim() && !loading && !hasAnyResults && (
            <div className="text-center py-8 text-slate-500">
              <p className="text-sm font-medium">No direct records found for "{query}".</p>
              <p className="text-xs text-slate-400 mt-1">Try broader terms or check the universal problem selector on the homepage.</p>
            </div>
          )}

          {results?.scholarships?.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Scholarships & Financial Aid
              </div>
              <div className="space-y-1.5">
                {results.scholarships.slice(0, 3).map((item: any) => (
                  <div
                    key={item.id}
                    onClick={() => handleSelect(item.targetUrl)}
                    className="p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 cursor-pointer transition-colors"
                  >
                    <div className="font-medium text-slate-800 text-sm">{item.title}</div>
                    <div className="text-xs text-slate-500">{item.organization} • {item.awardAmount}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {results?.legalTopics?.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-navy-800 mb-2 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5" /> Legal Guidance Topics
              </div>
              <div className="space-y-1.5">
                {results.legalTopics.slice(0, 3).map((item: any, idx: number) => (
                  <div
                    key={idx}
                    onClick={() => handleSelect(item.targetUrl)}
                    className="p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 cursor-pointer transition-colors"
                  >
                    <div className="font-medium text-slate-800 text-sm">{item.title}</div>
                    <div className="text-xs text-slate-500">Official procedures and guidance checklists</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {results?.publicReports?.length > 0 && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Public Infrastructure Reports
              </div>
              <div className="space-y-1.5">
                {results.publicReports.slice(0, 3).map((item: any) => (
                  <div
                    key={item.referenceNumber}
                    onClick={() => handleSelect(item.targetUrl)}
                    className="p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 cursor-pointer transition-colors"
                  >
                    <div className="font-medium text-slate-800 text-sm flex items-center justify-between">
                      <span>{item.title}</span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">{item.referenceNumber}</span>
                    </div>
                    <div className="text-xs text-slate-500">{item.category} • {item.area}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-3 bg-slate-50 border-t border-slate-100 text-right text-xs text-slate-400">
          Press <kbd className="px-1.5 py-0.5 bg-white border border-slate-200 rounded text-slate-600 font-mono">ESC</kbd> to exit
        </div>
      </div>
    </div>
  );
};
