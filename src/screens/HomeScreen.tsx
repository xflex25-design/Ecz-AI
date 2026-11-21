import React from 'react';
import { ECZGradeLevel, GRADE_LEVELS } from '../types/ecz';
import { Sparkles, FileText, Award, Camera, GraduationCap, CheckSquare, BookOpen, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

interface HomeScreenProps {
  setCurrentTab: (tab: string) => void;
  selectedGrade: ECZGradeLevel;
  setSelectedGrade: (grade: ECZGradeLevel) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  setCurrentTab,
  selectedGrade,
  setSelectedGrade
}) => {
  const activeGradeObj = GRADE_LEVELS.find(g => g.id === selectedGrade) || GRADE_LEVELS[0];

  const features = [
    {
      id: 'tutor',
      title: 'ECZ AI Study Tutor',
      description: 'Ask any syllabus question and get step-by-step answers following official ECZ marking schemes.',
      icon: Sparkles,
      color: 'from-emerald-500 to-teal-600',
      badge: 'Gemini AI'
    },
    {
      id: 'papers',
      title: 'Past Papers Archive',
      description: 'Access official Grade 7, 9, 12 and GCE past papers with complete solutions & M1/A1 marking keys.',
      icon: FileText,
      color: 'from-blue-600 to-indigo-600',
      badge: '2020-2023'
    },
    {
      id: 'mock',
      title: 'Mock Exam Simulator',
      description: 'Test yourself under timed examination conditions with instant scoring and ECZ grade conversion.',
      icon: Award,
      color: 'from-amber-500 to-orange-600',
      badge: 'Interactive'
    },
    {
      id: 'scanner',
      title: 'AI Question Scanner',
      description: 'Snap or upload any homework or exam question to get instant optical recognition and step-by-step solutions.',
      icon: Camera,
      color: 'from-purple-600 to-pink-600',
      badge: 'OCR & AI'
    },
    {
      id: 'bestsix',
      title: 'Best Six Points Calculator',
      description: 'Compute your Grade 12 School Certificate points for UNZA and CBU university degree eligibility.',
      icon: GraduationCap,
      color: 'from-emerald-600 to-green-700',
      badge: 'University'
    },
    {
      id: 'revision',
      title: 'Study Hub & Planner',
      description: 'Organize study tasks, track exam countdowns, and master core formulas across all subjects.',
      icon: CheckSquare,
      color: 'from-cyan-600 to-blue-700',
      badge: 'Planner'
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white shadow-xl">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative px-6 sm:px-12 py-12 sm:py-16 max-w-4xl">
          <div className="inline-flex items-center space-x-2 bg-emerald-800/80 border border-emerald-600/50 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span>Examinations Council of Zambia Official Syllabus</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Master Your ECZ Exams with AI Intelligence
          </h1>
          <p className="mt-4 text-base sm:text-lg text-emerald-100 max-w-2xl font-normal leading-relaxed">
            Your personal AI tutor for <span className="font-bold text-white">Grades 7, 9, 12 and GCE</span>. Get step-by-step marking schemes, past paper solutions, and university entrance calculators.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => setCurrentTab('tutor')}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:shadow-emerald-500/25 transition-all flex items-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Ask AI Tutor Now</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            <button
              onClick={() => setCurrentTab('papers')}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-2xl font-semibold backdrop-blur-md transition-all flex items-center space-x-2"
            >
              <FileText className="w-5 h-5 text-emerald-300" />
              <span>Browse Past Papers</span>
            </button>
          </div>
        </div>

        {/* Decorative badge bottom right */}
        <div className="absolute right-6 bottom-6 hidden md:flex flex-col items-end text-right text-emerald-300/80 text-xs font-medium space-y-1">
          <div className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Curriculum Aligned</span>
          </div>
          <div>Paper 1 & Paper 2 Ready</div>
        </div>
      </div>

      {/* Grade Level Quick Selector Ribbon */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Current Study Level: <span className="text-emerald-600">{activeGradeObj.displayName}</span></h2>
            <p className="text-sm text-slate-500">{activeGradeObj.examName}</p>
          </div>
          <span className="mt-2 sm:mt-0 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Active Syllabus Loaded
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {GRADE_LEVELS.map((g) => {
            const isSelected = selectedGrade === g.id;
            return (
              <button
                key={g.id}
                onClick={() => setSelectedGrade(g.id)}
                className={`p-3 rounded-xl text-center transition-all border ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md font-bold'
                    : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200 font-medium text-sm'
                }`}
              >
                <div>{g.shortName}</div>
                <div className={`text-[10px] mt-0.5 truncate ${isSelected ? 'text-emerald-100' : 'text-slate-400'}`}>
                  {g.displayName}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.id}
              onClick={() => setCurrentTab(f.id)}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 hover:shadow-xl hover:border-emerald-200 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${f.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-emerald-800 transition-colors">
                    {f.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {f.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-emerald-600 group-hover:text-emerald-700">
                <span>Explore feature</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
