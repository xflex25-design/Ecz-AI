import React, { useState } from 'react';
import { ECZGradeLevel, GRADE_LEVELS } from '../types/ecz';
import { BookOpen, Sparkles, Award, FileText, Camera, CheckSquare, ChevronDown, GraduationCap, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  selectedGrade: ECZGradeLevel;
  setSelectedGrade: (grade: ECZGradeLevel) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  selectedGrade,
  setSelectedGrade
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [gradeDropdownOpen, setGradeDropdownOpen] = useState(false);

  const activeGradeObj = GRADE_LEVELS.find(g => g.id === selectedGrade) || GRADE_LEVELS[0];

  const navItems = [
    { id: 'home', label: 'Dashboard', icon: BookOpen },
    { id: 'tutor', label: 'AI Tutor', icon: Sparkles },
    { id: 'papers', label: 'Past Papers', icon: FileText },
    { id: 'mock', label: 'Mock Exam', icon: Award },
    { id: 'scanner', label: 'AI Scanner', icon: Camera },
    { id: 'bestsix', label: 'Best Six Points', icon: GraduationCap },
    { id: 'revision', label: 'Study Hub', icon: CheckSquare },
  ];

  return (
    <header className="bg-emerald-950 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentTab('home')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg font-bold text-xl text-white border border-emerald-400/30">
              ECZ
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg tracking-tight">ECZ AI</span>
                <span className="text-xs bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full font-medium">Zambia</span>
              </div>
              <p className="text-xs text-emerald-300 hidden sm:block">Examinations Council of Zambia Study Assistant</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-800 text-white shadow-inner'
                      : 'text-emerald-100 hover:bg-emerald-900/60 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 text-emerald-300" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Grade Level Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setGradeDropdownOpen(!gradeDropdownOpen)}
              className="flex items-center space-x-2 bg-emerald-900 hover:bg-emerald-800 border border-emerald-700/60 text-white px-3 py-1.5 rounded-xl text-sm font-semibold shadow-sm transition-all"
            >
              <GraduationCap className="w-4 h-4 text-teal-300" />
              <span>{activeGradeObj.displayName}</span>
              <ChevronDown className="w-4 h-4 text-emerald-300" />
            </button>

            {gradeDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white text-slate-900 rounded-2xl shadow-xl border border-slate-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Select ECZ Education Level
                </div>
                <div className="max-h-72 overflow-y-auto py-1">
                  {GRADE_LEVELS.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        setSelectedGrade(g.id);
                        setGradeDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-emerald-50 flex items-center justify-between ${
                        selectedGrade === g.id ? 'bg-emerald-100/70 font-bold text-emerald-900' : 'text-slate-700'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{g.displayName}</div>
                        <div className="text-xs text-slate-500 truncate max-w-[180px]">{g.examName}</div>
                      </div>
                      {selectedGrade === g.id && (
                        <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden ml-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-emerald-200 hover:bg-emerald-900 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-emerald-950 border-t border-emerald-900 px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-emerald-800 text-white' : 'text-emerald-200 hover:bg-emerald-900'
                }`}
              >
                <Icon className="w-5 h-5 text-emerald-300" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
