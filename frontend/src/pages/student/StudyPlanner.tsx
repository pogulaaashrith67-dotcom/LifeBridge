import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Edit2,
  Save,
  BarChart2,
  AlertCircle,
  BookOpen,
  Loader2,
  Sparkles
} from 'lucide-react';
import { api } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { StudyPlan, StudyTask } from '../../types';

export const StudyPlanner: React.FC = () => {
  const { user } = useAuth();
  const [plans, setPlans] = useState<StudyPlan[]>([]);
  const [activePlan, setActivePlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // New plan state
  const [newPlanTitle, setNewPlanTitle] = useState('');
  const [availableHours, setAvailableHours] = useState(15);
  const [viewMode, setViewMode] = useState<'all' | 'weekly' | 'daily'>('all');

  // Task form state
  const [taskTitle, setTaskTitle] = useState('');
  const [taskSubject, setTaskSubject] = useState('Data Structures');
  const [taskTopic, setTaskTopic] = useState('');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskPriority, setTaskPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');

  const fetchPlans = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await api.get('/students/study-plans');
      if (res.data?.success) {
        setPlans(res.data.plans);
        if (res.data.plans.length > 0 && !activePlan) {
          setActivePlan(res.data.plans[0]);
        }
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, [user]);

  const handleCreatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlanTitle.trim()) return;

    setSaving(true);
    try {
      const res = await api.post('/students/study-plans', {
        title: newPlanTitle.trim(),
        availableHoursPerWeek: availableHours,
        subjects: [
          { name: 'Computer Science', color: '#0d9488' },
          { name: 'Mathematics', color: '#3b82f6' },
          { name: 'Electives', color: '#8b5cf6' }
        ],
        tasks: []
      });
      if (res.data?.success) {
        setPlans([res.data.plan, ...plans]);
        setActivePlan(res.data.plan);
        setNewPlanTitle('');
        setNotification({ type: 'success', text: `Plan "${res.data.plan.title}" created in MongoDB.` });
      }
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message || 'Failed to create plan.' });
    } finally {
      setSaving(false);
      setTimeout(() => setNotification(null), 3500);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePlan || !taskTitle.trim() || !taskSubject.trim()) return;

    const newTask: StudyTask = {
      title: taskTitle.trim(),
      subject: taskSubject.trim(),
      topic: taskTopic.trim() || undefined,
      dueDate: taskDueDate || undefined,
      priority: taskPriority,
      completed: false
    };

    const updatedTasks = [...activePlan.tasks, newTask];
    await savePlanChanges({ tasks: updatedTasks });

    setTaskTitle('');
    setTaskTopic('');
  };

  const handleToggleTask = async (taskIndex: number) => {
    if (!activePlan) return;
    const updatedTasks = [...activePlan.tasks];
    updatedTasks[taskIndex].completed = !updatedTasks[taskIndex].completed;
    await savePlanChanges({ tasks: updatedTasks });
  };

  const handleDeleteTask = async (taskIndex: number) => {
    if (!activePlan) return;
    const updatedTasks = activePlan.tasks.filter((_, idx) => idx !== taskIndex);
    await savePlanChanges({ tasks: updatedTasks });
  };

  const savePlanChanges = async (updates: Partial<StudyPlan>) => {
    if (!activePlan) return;
    setSaving(true);
    try {
      const res = await api.patch(`/students/study-plans/${activePlan._id}`, updates);
      if (res.data?.success) {
        setActivePlan(res.data.plan);
        setPlans(plans.map(p => p._id === res.data.plan._id ? res.data.plan : p));
        setNotification({ type: 'success', text: 'Plan synced to database.' });
      }
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message || 'Failed to sync update.' });
    } finally {
      setSaving(false);
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const handleDeletePlan = async () => {
    if (!activePlan) return;
    if (!confirm(`Are you sure you want to delete "${activePlan.title}"?`)) return;

    try {
      await api.delete(`/students/study-plans/${activePlan._id}`);
      const remaining = plans.filter(p => p._id !== activePlan._id);
      setPlans(remaining);
      setActivePlan(remaining.length > 0 ? remaining[0] : null);
      setNotification({ type: 'success', text: 'Study plan deleted.' });
    } catch (err: any) {
      setNotification({ type: 'error', text: err.message || 'Failed to delete plan.' });
    }
  };

  // Calculations
  const totalTasks = activePlan?.tasks?.length || 0;
  const completedTasks = activePlan?.tasks?.filter(t => t.completed).length || 0;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold uppercase tracking-wider mb-2">
            <Calendar className="w-4 h-4" />
            MongoDB-Backed Academic Schedule
          </div>
          <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight">Study Planner & Task Tracker</h1>
        </div>

        {saving && (
          <div className="flex items-center gap-1.5 text-xs text-teal-700 bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-200 animate-pulse">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving changes to database...
          </div>
        )}
      </div>

      {notification && (
        <div
          className={`p-3.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
            notification.type === 'success' ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-red-50 text-red-700 border border-red-200'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0 text-teal-600" />
          {notification.text}
        </div>
      )}

      {/* Plan Selector or Creator */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Existing plans bar */}
        <div className="md:col-span-7 flex flex-wrap items-center gap-2">
          {plans.map((p) => (
            <button
              key={p._id}
              onClick={() => setActivePlan(p)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activePlan?._id === p._id
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {p.title}
            </button>
          ))}
          {plans.length === 0 && !loading && (
            <span className="text-xs text-slate-400">No study plans created yet. Use the form on the right.</span>
          )}
        </div>

        {/* Create new plan form */}
        <div className="md:col-span-5 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
          <form onSubmit={handleCreatePlan} className="flex gap-2">
            <input
              type="text"
              required
              value={newPlanTitle}
              onChange={(e) => setNewPlanTitle(e.target.value)}
              placeholder="e.g. Semester 5 Finals"
              className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-teal-500"
            />
            <button
              type="submit"
              disabled={saving}
              className="px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shrink-0"
            >
              + Create Plan
            </button>
          </form>
        </div>
      </div>

      {activePlan ? (
        <div className="space-y-6">
          {/* Active Plan Overview Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-navy-900">{activePlan.title}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Target study capacity: <strong>{activePlan.availableHoursPerWeek} hrs/week</strong> • {totalTasks} total tasks
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold text-slate-600">
                  <button
                    onClick={() => setViewMode('all')}
                    className={`px-3 py-1 rounded-lg ${viewMode === 'all' ? 'bg-white text-slate-900 shadow-xs' : ''}`}
                  >
                    All Tasks
                  </button>
                  <button
                    onClick={() => setViewMode('weekly')}
                    className={`px-3 py-1 rounded-lg ${viewMode === 'weekly' ? 'bg-white text-slate-900 shadow-xs' : ''}`}
                  >
                    Weekly Horizon
                  </button>
                </div>

                <button
                  onClick={handleDeletePlan}
                  className="p-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs transition-colors"
                  title="Delete this study plan"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Progress Meter */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Completion Status ({completedTasks}/{totalTasks} tasks)</span>
                <span className="text-teal-700">{progressPercent}% Completed</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-teal-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Add Task Form */}
            <form onSubmit={handleAddTask} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-4">
                <label className="block text-[11px] font-semibold text-slate-700 uppercase mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Practice Dynamic Programming"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-700 uppercase mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={taskSubject}
                  onChange={(e) => setTaskSubject(e.target.value)}
                  placeholder="Subject name"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-700 uppercase mb-1">Due Date</label>
                <input
                  type="date"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-700 uppercase mb-1">Priority</label>
                <select
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4 text-teal-400" /> Add Task
                </button>
              </div>
            </form>

            {/* Tasks List */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-800">Assigned Tasks</h3>
              {activePlan.tasks.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                  No tasks added to this study plan yet. Fill out the form above to schedule assignments.
                </div>
              ) : (
                <div className="space-y-2">
                  {activePlan.tasks.map((task, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                        task.completed
                          ? 'bg-slate-50/60 border-slate-200 opacity-60'
                          : 'bg-white border-slate-200 shadow-xs'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleToggleTask(idx)}
                          className="text-teal-600 hover:text-teal-700 shrink-0"
                        >
                          {task.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-teal-600 fill-teal-50" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-300 hover:text-teal-500" />
                          )}
                        </button>
                        <div>
                          <div className={`text-sm font-semibold ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                            {task.title}
                          </div>
                          <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                            <span className="font-medium text-slate-700">{task.subject}</span>
                            {task.dueDate && <span>• Due {new Date(task.dueDate).toLocaleDateString()}</span>}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                            task.priority === 'High'
                              ? 'bg-red-50 text-red-700 border border-red-200'
                              : task.priority === 'Medium'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {task.priority}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteTask(idx)}
                          className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                          title="Delete task"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-4">
          <Calendar className="w-12 h-12 text-teal-600 mx-auto" />
          <h2 className="text-xl font-bold text-navy-900">No Study Plan Active</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Create your first academic plan to schedule revision goals, prioritize assignments, and persist your weekly checklist to MongoDB.
          </p>
        </div>
      )}
    </div>
  );
};
