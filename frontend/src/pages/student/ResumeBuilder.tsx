import React, { useState, useEffect } from 'react';
import {
  FileText,
  User,
  GraduationCap,
  Wrench,
  FolderGit2,
  Briefcase,
  Award,
  ArrowRight,
  ArrowLeft,
  Save,
  Copy,
  Printer,
  Trash2,
  CheckCircle2,
  Plus,
  X,
  Loader2,
  FolderOpen
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { ResumeDraft } from '../../types';

export const ResumeBuilder: React.FC = () => {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [existingDrafts, setExistingDrafts] = useState<ResumeDraft[]>([]);
  const [selectedDraftId, setSelectedDraftId] = useState<string | null>(null);

  // Form State
  const [personalInfo, setPersonalInfo] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: '',
    summary: '',
    linkedin: '',
    github: '',
    portfolio: ''
  });

  const [education, setEducation] = useState<Array<{
    institution: string;
    degree: string;
    fieldOfStudy: string;
    startDate: string;
    endDate: string;
    grade: string;
  }>>([
    { institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '', grade: '' }
  ]);

  const [skills, setSkills] = useState<string[]>(['React', 'TypeScript', 'Node.js', 'Git']);
  const [newSkill, setNewSkill] = useState('');

  const [projects, setProjects] = useState<Array<{
    title: string;
    description: string;
    techStack: string;
    link: string;
  }>>([
    { title: '', description: '', techStack: '', link: '' }
  ]);

  const [experience, setExperience] = useState<Array<{
    company: string;
    role: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }>>([]);

  const [achievements, setAchievements] = useState<Array<{
    title: string;
    issuer: string;
    date: string;
    description: string;
  }>>([]);

  const [notification, setNotification] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch user's existing resume drafts
  const fetchDrafts = async () => {
    if (!user) return;
    try {
      const res = await api.get('/students/resumes');
      if (res.data?.success) {
        setExistingDrafts(res.data.resumes);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchDrafts();
  }, [user]);

  const handleLoadDraft = (draft: ResumeDraft) => {
    setSelectedDraftId(draft._id);
    setPersonalInfo({
      fullName: draft.personalInfo?.fullName || '',
      email: draft.personalInfo?.email || '',
      phone: draft.personalInfo?.phone || '',
      location: draft.personalInfo?.location || '',
      summary: draft.personalInfo?.summary || '',
      linkedin: draft.personalInfo?.linkedin || '',
      github: draft.personalInfo?.github || '',
      portfolio: draft.personalInfo?.portfolio || ''
    });
    setEducation(draft.education?.length ? draft.education.map(e => ({ institution: e.institution || '', degree: e.degree || '', fieldOfStudy: e.fieldOfStudy || '', startDate: e.startDate || '', endDate: e.endDate || '', grade: e.grade || '' })) : [{ institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '', grade: '' }]);
    setSkills(draft.skills || []);
    setProjects(draft.projects?.map(p => ({
      title: p.title,
      description: p.description,
      techStack: p.techStack?.join(', ') || '',
      link: p.link || ''
    })) || []);
    setExperience(draft.experience?.map(x => ({ company: x.company || '', role: x.role || '', location: x.location || '', startDate: x.startDate || '', endDate: x.endDate || '', description: x.description || '' })) || []);
    setAchievements(draft.achievements?.map(a => ({ title: a.title || '', issuer: a.issuer || '', date: a.date || '', description: a.description || '' })) || []);
    setNotification({ type: 'success', text: 'Loaded draft into builder.' });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSaveDraft = async () => {
    if (!user) {
      setNotification({ type: 'error', text: 'Please sign in to save resume drafts to your account.' });
      return;
    }

    setLoading(true);
    const payload = {
      templatePreference: 'modern',
      personalInfo,
      education: education.filter(e => e.institution.trim()),
      skills,
      projects: projects.filter(p => p.title.trim()).map(p => ({
        ...p,
        techStack: p.techStack.split(',').map(s => s.trim()).filter(Boolean)
      })),
      experience: experience.filter(e => e.company.trim()),
      achievements: achievements.filter(a => a.title.trim())
    };

    try {
      if (selectedDraftId) {
        await api.patch(`/students/resumes/${selectedDraftId}`, payload);
        setNotification({ type: 'success', text: 'Resume draft updated in database.' });
      } else {
        const res = await api.post('/students/resumes', payload);
        if (res.data?.resume?._id) {
          setSelectedDraftId(res.data.resume._id);
        }
        setNotification({ type: 'success', text: 'New resume draft saved to database.' });
      }
      fetchDrafts();
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message || 'Failed to save resume draft.' });
    } finally {
      setLoading(false);
      setTimeout(() => setNotification(null), 3500);
    }
  };

  const handleDeleteDraft = async () => {
    if (!selectedDraftId) return;
    if (!confirm('Are you sure you want to delete this resume draft?')) return;

    try {
      await api.delete(`/students/resumes/${selectedDraftId}`);
      setSelectedDraftId(null);
      fetchDrafts();
      setNotification({ type: 'success', text: 'Resume draft deleted.' });
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message || 'Failed to delete.' });
    }
  };

  const handleCopyText = () => {
    const text = `
${personalInfo.fullName}
${personalInfo.email} | ${personalInfo.phone} | ${personalInfo.location}
${personalInfo.linkedin ? `LinkedIn: ${personalInfo.linkedin}` : ''}
${personalInfo.github ? `GitHub: ${personalInfo.github}` : ''}

SUMMARY
${personalInfo.summary}

EDUCATION
${education.map(e => `${e.degree} in ${e.fieldOfStudy} - ${e.institution} (${e.startDate} - ${e.endDate}) [Grade: ${e.grade}]`).join('\n')}

TECHNICAL SKILLS
${skills.join(', ')}

PROJECTS
${projects.map(p => `${p.title} (${p.techStack})\n${p.description}\n${p.link}`).join('\n\n')}

EXPERIENCE
${experience.map(exp => `${exp.role} at ${exp.company} (${exp.startDate} - ${exp.endDate})\n${exp.description}`).join('\n\n')}

ACHIEVEMENTS
${achievements.map(a => `${a.title} - ${a.issuer} (${a.date})\n${a.description}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setNotification({ type: 'success', text: 'Resume text copied to clipboard!' });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const steps = [
    { num: 1, label: 'Personal', icon: User },
    { num: 2, label: 'Education', icon: GraduationCap },
    { num: 3, label: 'Skills', icon: Wrench },
    { num: 4, label: 'Projects', icon: FolderGit2 },
    { num: 5, label: 'Experience', icon: Briefcase },
    { num: 6, label: 'Awards', icon: Award }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header and Action Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <FileText className="w-4 h-4" />
            ATS-Formatted Multi-Step Builder
          </div>
          <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Interactive Resume Builder</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {existingDrafts.length > 0 && (
            <select
              onChange={(e) => {
                const found = existingDrafts.find(d => d._id === e.target.value);
                if (found) handleLoadDraft(found);
              }}
              value={selectedDraftId || ''}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 bg-white"
            >
              <option value="">Load Saved Draft ({existingDrafts.length})</option>
              {existingDrafts.map(d => (
                <option key={d._id} value={d._id}>
                  {d.personalInfo?.fullName || 'Untitled Draft'} ({new Date(d.updatedAt).toLocaleDateString()})
                </option>
              ))}
            </select>
          )}

          <button
            onClick={handleSaveDraft}
            disabled={loading}
            className="px-4 py-2 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-400" /> : <Save className="w-3.5 h-3.5" />}
            {selectedDraftId ? 'Update Draft' : 'Save Draft'}
          </button>

          <button
            onClick={handleCopyText}
            className="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Copy className="w-3.5 h-3.5" /> Copy Text
          </button>

          <button
            onClick={() => window.print()}
            className="px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" /> Print / Export PDF
          </button>

          {selectedDraftId && (
            <button
              onClick={handleDeleteDraft}
              className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition-colors"
              title="Delete this draft"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {notification && (
        <div
          className={`p-3.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
            notification.type === 'success' ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-red-50 text-red-700 border border-red-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {notification.text}
        </div>
      )}

      {/* Step Indicators */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {steps.map((s) => {
          const Icon = s.icon;
          const isActive = currentStep === s.num;
          const isDone = currentStep > s.num;
          return (
            <button
              key={s.num}
              onClick={() => setCurrentStep(s.num)}
              className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 ${
                isActive
                  ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                  : isDone
                  ? 'bg-teal-50 text-teal-800 border-teal-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-teal-400' : isDone ? 'text-teal-600' : 'text-slate-400'}`} />
              <div className="text-xs">
                <span className="block font-semibold">Step {s.num}</span>
                <span className="truncate block opacity-80">{s.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Form Left, Preview Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Inputs (Left) */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          {/* STEP 1: PERSONAL */}
          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in">
              <h3 className="text-lg font-bold text-navy-900">Personal & Contact Details</h3>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={personalInfo.fullName}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, fullName: e.target.value })}
                  placeholder="e.g. Alex Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={personalInfo.email}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={personalInfo.phone}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  value={personalInfo.location}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, location: e.target.value })}
                  placeholder="e.g. Bengaluru, India"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Professional Summary</label>
                <textarea
                  rows={3}
                  value={personalInfo.summary}
                  onChange={(e) => setPersonalInfo({ ...personalInfo, summary: e.target.value })}
                  placeholder="Motivated undergraduate engineer passionate about building accessible web platforms..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn URL</label>
                  <input
                    type="text"
                    value={personalInfo.linkedin}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, linkedin: e.target.value })}
                    placeholder="linkedin.com/in/alex"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">GitHub URL</label>
                  <input
                    type="text"
                    value={personalInfo.github}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, github: e.target.value })}
                    placeholder="github.com/alex"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Portfolio Link</label>
                  <input
                    type="text"
                    value={personalInfo.portfolio}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, portfolio: e.target.value })}
                    placeholder="alexsharma.dev"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: EDUCATION */}
          {currentStep === 2 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-navy-900">Academic Background</h3>
                <button
                  type="button"
                  onClick={() => setEducation([...education, { institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '', grade: '' }])}
                  className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-semibold flex items-center gap-1 hover:bg-teal-100"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Degree
                </button>
              </div>

              {education.map((edu, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative">
                  {education.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setEducation(education.filter((_, i) => i !== idx))}
                      className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Institution</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => {
                          const list = [...education];
                          list[idx].institution = e.target.value;
                          setEducation(list);
                        }}
                        placeholder="e.g. National Institute of Tech"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Degree & Field</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => {
                          const list = [...education];
                          list[idx].degree = e.target.value;
                          setEducation(list);
                        }}
                        placeholder="e.g. B.Tech Computer Science"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Start Year</label>
                      <input
                        type="text"
                        value={edu.startDate}
                        onChange={(e) => {
                          const list = [...education];
                          list[idx].startDate = e.target.value;
                          setEducation(list);
                        }}
                        placeholder="2023"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">End / Expected</label>
                      <input
                        type="text"
                        value={edu.endDate}
                        onChange={(e) => {
                          const list = [...education];
                          list[idx].endDate = e.target.value;
                          setEducation(list);
                        }}
                        placeholder="2027"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">GPA / Score</label>
                      <input
                        type="text"
                        value={edu.grade}
                        onChange={(e) => {
                          const list = [...education];
                          list[idx].grade = e.target.value;
                          setEducation(list);
                        }}
                        placeholder="8.8 / 10"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 3: SKILLS */}
          {currentStep === 3 && (
            <div className="space-y-4 animate-in fade-in">
              <h3 className="text-lg font-bold text-navy-900">Technical Skills & Competencies</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                  placeholder="Type a skill (e.g. Python, Docker, SQL) and press Enter"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal-500"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-4 py-2.5 bg-navy-900 text-white rounded-xl text-xs font-semibold hover:bg-navy-800"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-medium border border-slate-200"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-slate-400 hover:text-red-500"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: PROJECTS */}
          {currentStep === 4 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-navy-900">Featured Projects</h3>
                <button
                  type="button"
                  onClick={() => setProjects([...projects, { title: '', description: '', techStack: '', link: '' }])}
                  className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-semibold flex items-center gap-1 hover:bg-teal-100"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Project
                </button>
              </div>

              {projects.map((proj, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative">
                  {projects.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setProjects(projects.filter((_, i) => i !== idx))}
                      className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Project Name</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => {
                          const list = [...projects];
                          list[idx].title = e.target.value;
                          setProjects(list);
                        }}
                        placeholder="e.g. LifeBridge Platform"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Tech Stack (comma separated)</label>
                      <input
                        type="text"
                        value={proj.techStack}
                        onChange={(e) => {
                          const list = [...projects];
                          list[idx].techStack = e.target.value;
                          setProjects(list);
                        }}
                        placeholder="React, Express, MongoDB"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Project Link / Repo</label>
                    <input
                      type="text"
                      value={proj.link}
                      onChange={(e) => {
                        const list = [...projects];
                        list[idx].link = e.target.value;
                        setProjects(list);
                      }}
                      placeholder="github.com/user/project"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Impact & Description</label>
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) => {
                        const list = [...projects];
                        list[idx].description = e.target.value;
                        setProjects(list);
                      }}
                      placeholder="Built a full-stack platform serving civic complaints and student workflows..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 5: EXPERIENCE */}
          {currentStep === 5 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-navy-900">Work Experience & Internships</h3>
                <button
                  type="button"
                  onClick={() => setExperience([...experience, { company: '', role: '', location: '', startDate: '', endDate: '', description: '' }])}
                  className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-semibold flex items-center gap-1 hover:bg-teal-100"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Experience
                </button>
              </div>

              {experience.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-slate-400 text-xs">
                  No experience entries added yet. Click "+ Add Experience" if applicable.
                </div>
              ) : (
                experience.map((exp, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative">
                    <button
                      type="button"
                      onClick={() => setExperience(experience.filter((_, i) => i !== idx))}
                      className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Org</label>
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => {
                            const list = [...experience];
                            list[idx].company = e.target.value;
                            setExperience(list);
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Role Title</label>
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => {
                            const list = [...experience];
                            list[idx].role = e.target.value;
                            setExperience(list);
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Duration</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) => {
                            const list = [...experience];
                            list[idx].startDate = e.target.value;
                            setExperience(list);
                          }}
                          placeholder="June 2025 - Aug 2025"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Location / Format</label>
                        <input
                          type="text"
                          value={exp.location}
                          onChange={(e) => {
                            const list = [...experience];
                            list[idx].location = e.target.value;
                            setExperience(list);
                          }}
                          placeholder="Remote / Onsite"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Key Responsibilities</label>
                      <textarea
                        rows={2}
                        value={exp.description}
                        onChange={(e) => {
                          const list = [...experience];
                          list[idx].description = e.target.value;
                          setExperience(list);
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* STEP 6: ACHIEVEMENTS */}
          {currentStep === 6 && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-navy-900">Certifications & Achievements</h3>
                <button
                  type="button"
                  onClick={() => setAchievements([...achievements, { title: '', issuer: '', date: '', description: '' }])}
                  className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-semibold flex items-center gap-1 hover:bg-teal-100"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Award
                </button>
              </div>

              {achievements.length === 0 ? (
                <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-slate-400 text-xs">
                  No awards or certifications added yet.
                </div>
              ) : (
                achievements.map((ach, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative">
                    <button
                      type="button"
                      onClick={() => setAchievements(achievements.filter((_, i) => i !== idx))}
                      className="absolute top-3 right-3 text-slate-400 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Honor / Certificate</label>
                        <input
                          type="text"
                          value={ach.title}
                          onChange={(e) => {
                            const list = [...achievements];
                            list[idx].title = e.target.value;
                            setAchievements(list);
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Issuing Body / Year</label>
                        <input
                          type="text"
                          value={ach.issuer}
                          onChange={(e) => {
                            const list = [...achievements];
                            list[idx].issuer = e.target.value;
                            setAchievements(list);
                          }}
                          placeholder="AWS / 2026"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Stepper Navigation Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              disabled={currentStep === 1}
              onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
              className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>

            <span className="text-xs text-slate-400 font-medium">Step {currentStep} of 6</span>

            <button
              type="button"
              disabled={currentStep === 6}
              onClick={() => setCurrentStep(prev => Math.min(6, prev + 1))}
              className="px-4 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 disabled:opacity-40 flex items-center gap-1.5"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Resume Preview (Right) */}
        <div className="lg:col-span-6 sticky top-24">
          <div className="bg-white rounded-3xl p-8 border border-slate-300 shadow-md print:shadow-none print:border-none print:p-0 space-y-6 text-slate-800" id="resume-preview-sheet">
            {/* Header */}
            <div className="border-b border-slate-800 pb-4 text-center space-y-1">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {personalInfo.fullName || 'YOUR FULL NAME'}
              </h2>
              <div className="text-xs text-slate-600 flex flex-wrap items-center justify-center gap-2">
                {personalInfo.email && <span>{personalInfo.email}</span>}
                {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                {personalInfo.location && <span>• {personalInfo.location}</span>}
              </div>
              <div className="text-xs text-teal-700 flex flex-wrap items-center justify-center gap-3 pt-0.5 font-medium">
                {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
                {personalInfo.github && <span>{personalInfo.github}</span>}
                {personalInfo.portfolio && <span>{personalInfo.portfolio}</span>}
              </div>
            </div>

            {/* Summary */}
            {personalInfo.summary && (
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-0.5">
                  Professional Summary
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">{personalInfo.summary}</p>
              </div>
            )}

            {/* Education */}
            {education.some(e => e.institution.trim()) && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-0.5">
                  Education
                </h4>
                <div className="space-y-1.5">
                  {education.filter(e => e.institution.trim()).map((edu, idx) => (
                    <div key={idx} className="flex justify-between items-start text-xs">
                      <div>
                        <div className="font-semibold text-slate-800">{edu.degree || 'Degree'}</div>
                        <div className="text-slate-500">{edu.institution}</div>
                      </div>
                      <div className="text-right text-slate-500 text-[11px]">
                        <div>{edu.startDate} - {edu.endDate}</div>
                        {edu.grade && <div className="font-medium text-slate-700">GPA: {edu.grade}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills */}
            {skills.length > 0 && (
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-0.5">
                  Technical Skills
                </h4>
                <div className="flex flex-wrap gap-1 text-xs text-slate-700">
                  {skills.map((s, idx) => (
                    <span key={idx} className="bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {projects.some(p => p.title.trim()) && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-0.5">
                  Key Projects
                </h4>
                <div className="space-y-2">
                  {projects.filter(p => p.title.trim()).map((p, idx) => (
                    <div key={idx} className="text-xs space-y-0.5">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-slate-800">{p.title}</span>
                        {p.link && <span className="text-[11px] text-teal-700">{p.link}</span>}
                      </div>
                      {p.techStack && <div className="text-[11px] text-slate-500 italic">Tech: {p.techStack}</div>}
                      <p className="text-slate-600 leading-snug">{p.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experience */}
            {experience.some(e => e.company.trim()) && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-0.5">
                  Experience
                </h4>
                <div className="space-y-2">
                  {experience.filter(e => e.company.trim()).map((exp, idx) => (
                    <div key={idx} className="text-xs space-y-0.5">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-slate-800">{exp.role} • {exp.company}</span>
                        <span className="text-[11px] text-slate-500">{exp.startDate}</span>
                      </div>
                      <p className="text-slate-600 leading-snug">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Achievements */}
            {achievements.some(a => a.title.trim()) && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-0.5">
                  Certifications & Honors
                </h4>
                <div className="space-y-1">
                  {achievements.filter(a => a.title.trim()).map((ach, idx) => (
                    <div key={idx} className="text-xs flex justify-between">
                      <span className="font-medium text-slate-800">{ach.title}</span>
                      <span className="text-slate-500 text-[11px]">{ach.issuer}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
