import React, { useState } from 'react';
import { HelpCircle, CheckCircle, ArrowRight, BookOpen, Clock, Users, Award } from 'lucide-react';

export const AcademicProblemSolver: React.FC = () => {
  const [selectedIssue, setSelectedIssue] = useState('exam-prep');

  const issues = [
    {
      id: 'exam-prep',
      title: 'Exam Preparation & Retention',
      icon: Award,
      summary: 'Struggling with vast syllabus, forgetting formulas, or high test anxiety before finals.',
      guidance: 'Break syllabus into active recall blocks (blurting method & flashcards) rather than passive reading.',
      checklist: [
        'Identify high-yield previous year questions (PYQs) for each subject',
        'Schedule 45-minute focused Pomodoro sessions with zero phone notifications',
        'Create single-page formula cheat sheets for day-before review',
        'Simulate a timed mock exam 3 days prior to testing day'
      ],
      nextAction: 'Create an exam study plan in LifeBridge Study Planner with 15 scheduled hours this week.'
    },
    {
      id: 'subject-difficulty',
      title: 'Complex Subject Difficulty',
      icon: BookOpen,
      summary: 'Concepts like Algorithms, Differential Calculus, or Theory of Computation seem impenetrable.',
      guidance: 'Apply the Feynman Technique: explain each concept in simple, layman analogies before coding.',
      checklist: [
        'Watch visual animations (e.g. 3Blue1Brown, Visualgo) to develop geometric intuition',
        'Solve 5 simplest beginner problems before attempting complex textbook exercises',
        'Book 20 minutes with a course teaching assistant or study peer to discuss sticking points',
        'Formulate specific questions rather than saying "I do not understand anything"'
      ],
      nextAction: 'Find beginner-friendly repositories and video guides on NPTEL and MIT OpenCourseWare.'
    },
    {
      id: 'time-management',
      title: 'Time Management & Procrastination',
      icon: Clock,
      summary: 'Falling behind on assignment submissions and feeling constantly overwhelmed.',
      guidance: 'Implement the 2-Minute Rule and Time Boxing to overcome initial friction.',
      checklist: [
        'Commit to working for just 5 minutes on the hardest task—friction disappears once started',
        'Assign hard calendar blocks for study hours instead of vague "free time" intentions',
        'Track daily screen time and set app limits during study hours',
        'Keep a daily priority list capped strictly at 3 primary objectives'
      ],
      nextAction: 'Input your target weekly study capacity into the LifeBridge Study Planner.'
    },
    {
      id: 'group-projects',
      title: 'Group Project Coordination',
      icon: Users,
      summary: 'Unequal workload distribution, unresponsive teammates, or lack of git collaboration.',
      guidance: 'Define explicit ownership boundaries and documented communication channels.',
      checklist: [
        'Create a shared GitHub Project Board with assigned milestone issues',
        'Agree upon weekly sync meetings and document minutes of meeting (MoM)',
        'Establish branch protection rules so code changes are reviewed objectively',
        'Keep teaching staff informed early if a member remains completely unreachable'
      ],
      nextAction: 'Review the Project Development milestones in LifeBridge for structured sprint blueprints.'
    }
  ];

  const current = issues.find(i => i.id === selectedIssue) || issues[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <HelpCircle className="w-4 h-4" />
          Targeted Academic Diagnostics
        </div>
        <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Academic Problem Solver</h1>
        <p className="text-sm text-slate-500 mt-1">
          Select the exact academic obstacle you are confronting to receive distinct procedural checklists and recovery plans.
        </p>
      </div>

      {/* Selectable Issue Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {issues.map((item) => {
          const Icon = item.icon;
          const isSelected = selectedIssue === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setSelectedIssue(item.id)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-5 h-5 mb-2 ${isSelected ? 'text-teal-400' : 'text-slate-500'}`} />
              <div className="font-bold text-sm">{item.title}</div>
            </button>
          );
        })}
      </div>

      {/* Detail Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md">
            Diagnostic Guidance
          </span>
          <h2 className="text-2xl font-bold text-navy-900 mt-2">{current.title}</h2>
          <p className="text-sm text-slate-600 mt-1">{current.summary}</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="font-semibold text-xs uppercase tracking-wider text-slate-700">Root Strategy</div>
          <p className="text-sm text-slate-800 leading-relaxed font-medium">{current.guidance}</p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">Actionable Recovery Checklist</h3>
          <div className="space-y-2.5">
            {current.checklist.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <CheckCircle className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-950 text-xs sm:text-sm">
          <strong>Recommended Next Step:</strong> {current.nextAction}
        </div>
      </div>
    </div>
  );
};
