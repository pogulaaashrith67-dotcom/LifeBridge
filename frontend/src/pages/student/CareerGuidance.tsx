import React, { useState } from 'react';
import { Compass, CheckCircle2, BookOpen, Code, Terminal, Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { api } from '../../api/client';

export const CareerGuidance: React.FC = () => {
  const [education, setEducation] = useState('Undergraduate (Engineering / CS)');
  const [interests, setInterests] = useState<string[]>(['Web Development']);
  const [skills, setSkills] = useState('JavaScript, React, HTML, CSS');
  const [careerGoals, setCareerGoals] = useState('Seeking junior software engineer internship');
  const [workStyle, setWorkStyle] = useState('Collaborative remote or hybrid teams');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const interestOptions = [
    'Web Development',
    'Artificial Intelligence',
    'Data Science & Analytics',
    'Cybersecurity',
    'Cloud Architecture',
    'Mobile Apps'
  ];

  const toggleInterest = (val: string) => {
    if (interests.includes(val)) {
      setInterests(interests.filter(i => i !== val));
    } else {
      setInterests([...interests, val]);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/students/career-guidance', {
        education,
        interests,
        skills: skills.split(',').map(s => s.trim()),
        careerGoals,
        workStyle
      });
      if (res.data?.success) {
        setResult(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Compass className="w-4 h-4" />
          Rule-Based Competency Evaluator
        </div>
        <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Career Guidance & Learning Roadmaps</h1>
        <p className="text-sm text-slate-500 mt-1">
          Evaluate your existing coursework, technical proficiencies, and aspirations to construct a 4-month milestone action plan.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Current Education Level
              </label>
              <select
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="Undergraduate (Engineering / CS)">Undergraduate (Engineering / CS)</option>
                <option value="Undergraduate (Sciences / Commerce)">Undergraduate (Sciences / Commerce)</option>
                <option value="Postgraduate / Masters">Postgraduate / Masters</option>
                <option value="Self-Taught / Career Transitioner">Self-Taught / Career Transitioner</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Primary Career Goal
              </label>
              <input
                type="text"
                value={careerGoals}
                onChange={(e) => setCareerGoals(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
              Areas of Interest (Select all that apply)
            </label>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => toggleInterest(opt)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    interests.includes(opt)
                      ? 'bg-navy-900 text-white border-navy-900 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {interests.includes(opt) ? '✓ ' : '+ '} {opt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Current Skills & Programming Languages (Comma separated)
            </label>
            <input
              type="text"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g. JavaScript, Python, Git, SQL"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-colors shadow-md flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                Evaluating Roadmaps...
              </>
            ) : (
              <>
                Generate Career Roadmap & Next Steps
                <ArrowRight className="w-4 h-4 text-teal-200" />
              </>
            )}
          </button>
        </form>
      </div>

      {result && result.tracks && (
        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 text-xs flex items-center justify-between">
            <span><strong>Analysis Complete:</strong> Evaluated using transparent rule-based competency matching.</span>
            <span className="font-mono bg-white px-2.5 py-1 rounded text-teal-700 border border-teal-200 font-semibold">100% Rule Engine</span>
          </div>

          {result.tracks.map((t: any, idx: number) => (
            <div key={idx} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-xl font-bold text-navy-900">{t.trackTitle}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{t.summary}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 font-semibold text-xs shrink-0">
                  {t.matchScore}
                </span>
              </div>

              {/* Skills to develop */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Priority Skills to Develop</h4>
                <div className="flex flex-wrap gap-2">
                  {t.skillsToDevelop.map((s: string, i: number) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-medium">
                      • {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4-Month Roadmap */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">4-Month Structured Milestone Roadmap</h4>
                <div className="space-y-2">
                  {t.learningRoadmap.map((m: string, i: number) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-navy-900 text-teal-400 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Ideas & Interview Prep */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-2">
                  <div className="font-bold text-xs uppercase tracking-wider text-indigo-900 flex items-center gap-1.5">
                    <Code className="w-4 h-4 text-indigo-600" /> Recommended Portfolio Projects
                  </div>
                  <ul className="text-xs text-indigo-950 space-y-1.5">
                    {t.projectIdeas.map((p: string, i: number) => (
                      <li key={i}>• {p}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-100 space-y-2">
                  <div className="font-bold text-xs uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                    <Terminal className="w-4 h-4 text-amber-600" /> Interview Focus
                  </div>
                  <p className="text-xs text-amber-950 leading-relaxed">{t.interviewPrep}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-100 text-slate-800 text-xs">
                <strong>Next Immediate Action:</strong> {t.nextSteps}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
