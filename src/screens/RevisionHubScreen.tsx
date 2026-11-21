import React, { useState } from 'react';
import { StudyTask, FormulaCard, ECZGradeLevel } from '../types/ecz';
import { CheckSquare, Plus, Trash2, BookOpen, CheckCircle2, Clock, Calendar, Sparkles } from 'lucide-react';

interface RevisionHubScreenProps {
  selectedGrade: ECZGradeLevel;
}

export const RevisionHubScreen: React.FC<RevisionHubScreenProps> = ({ selectedGrade }) => {
  const [tasks, setTasks] = useState<StudyTask[]>([
    { id: '1', title: 'Complete 2023 Mathematics Paper 1', subject: 'Mathematics', targetDate: '2026-11-25', priority: 'High', isCompleted: true },
    { id: '2', title: 'Review English Summary Writing Rules', subject: 'English', targetDate: '2026-11-26', priority: 'Normal', isCompleted: false },
    { id: '3', title: 'Memorize Biology Photosynthesis equations', subject: 'Biology', targetDate: '2026-11-28', priority: 'High', isCompleted: false }
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskSubject, setNewTaskSubject] = useState('Mathematics');

  const formulas: FormulaCard[] = [
    {
      id: 'f1',
      subject: 'Mathematics',
      gradeLevel: 'GRADE_12',
      topic: 'Quadratic Equations',
      title: 'Quadratic Formula',
      formula: 'x = [-b ± √(b² - 4ac)] / (2a)',
      explanation: 'Used to solve quadratic equations ax² + bx + c = 0 that do not factorize easily.',
      example: 'For 3x² - 7x - 5 = 0, a = 3, b = -7, c = -5 gives x = 2.91 or -0.57.'
    },
    {
      id: 'f2',
      subject: 'Mathematics',
      gradeLevel: 'GRADE_12',
      topic: 'Earth Geometry',
      title: 'Distance Along Parallel of Latitude',
      formula: 'Distance = (θ / 360°) * 2πR cos(α)  or  60θ cos(α) nm',
      explanation: 'Where θ is the difference in longitude and α is the latitude.',
      example: 'For 60° longitude difference along 40°N latitude: 60 * 60 * cos(40°) = 2757.8 nm.'
    },
    {
      id: 'f3',
      subject: 'Physics',
      gradeLevel: 'GRADE_12',
      topic: 'Mechanics',
      title: 'Newton\'s Second Law & Kinematics',
      formula: 'F = ma,  v = u + at,  s = ut + ½at²',
      explanation: 'Fundamental equations for acceleration, force, velocity and displacement.',
      example: 'An object accelerating at 2 m/s² for 5s from rest travels s = 0 + ½(2)(25) = 25 meters.'
    }
  ];

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    const task: StudyTask = {
      id: Date.now().toString(),
      title: newTaskTitle,
      subject: newTaskSubject,
      targetDate: new Date().toISOString().split('T')[0],
      priority: 'Normal',
      isCompleted: false
    };
    setTasks([task, ...tasks]);
    setNewTaskTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-md">
        <div className="inline-flex items-center space-x-2 bg-emerald-800/80 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          <CheckSquare className="w-3.5 h-3.5 text-teal-300" />
          <span>Revision & Study Planner</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Study Hub & Core Formulas</h1>
        <p className="text-sm text-emerald-200 mt-1 max-w-xl">
          Manage your daily revision checklist, track exam preparation tasks, and review essential ECZ formula cards.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Study Planner Tasks */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                <CheckSquare className="w-5 h-5 text-emerald-600" />
                <span>Revision Tasks & Checklist</span>
              </h2>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
                {tasks.filter(t => t.isCompleted).length} / {tasks.length} Completed
              </span>
            </div>

            {/* Add Task */}
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Add revision task (e.g. Revise Calculus)..."
                className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                onClick={handleAddTask}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm flex items-center space-x-1 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </div>

            {/* Task List */}
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {tasks.map(task => (
                <div key={task.id} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={task.isCompleted}
                      onChange={() => toggleTask(task.id)}
                      className="w-5 h-5 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    />
                    <div>
                      <div className={`text-sm font-bold ${task.isCompleted ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {task.title}
                      </div>
                      <div className="text-xs text-slate-500 flex items-center space-x-2 mt-0.5">
                        <span className="font-semibold text-emerald-700">{task.subject}</span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>{task.targetDate}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Formula Cards */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-6">
          <h2 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            <span>Essential ECZ Formula Cheat Sheet</span>
          </h2>

          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
            {formulas.map(f => (
              <div key={f.id} className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold bg-emerald-700 text-white px-3 py-1 rounded-full">
                    {f.subject} • {f.topic}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{f.title}</span>
                </div>

                <div className="bg-white p-3 rounded-xl border border-emerald-200 font-mono text-center text-sm font-extrabold text-emerald-950">
                  {f.formula}
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">{f.explanation}</p>
                <div className="text-[11px] text-emerald-800 bg-white/80 p-2.5 rounded-xl border border-emerald-100 font-medium">
                  <span className="font-bold">Example:</span> {f.example}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
