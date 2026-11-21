import React, { useState } from 'react';
import { ECZGradeLevel, GRADE_LEVELS, ECZPastPaper } from '../types/ecz';
import { PAST_PAPERS, getSubjectsForGrade } from '../data/eczData';
import { FileText, Download, CheckCircle2, Clock, Award, ChevronRight, Search, BookOpen } from 'lucide-react';

interface PastPapersScreenProps {
  selectedGrade: ECZGradeLevel;
  onSelectPaper: (paper: ECZPastPaper) => void;
}

export const PastPapersScreen: React.FC<PastPapersScreenProps> = ({
  selectedGrade,
  onSelectPaper
}) => {
  const activeGradeObj = GRADE_LEVELS.find(g => g.id === selectedGrade) || GRADE_LEVELS[0];
  const subjects = getSubjectsForGrade(selectedGrade);

  const [selectedSubject, setSelectedSubject] = useState<string>('All Subjects');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [downloadedIds, setDownloadedIds] = useState<string[]>(['g12_math_2023_p1']);

  const filteredPapers = PAST_PAPERS.filter(paper => {
    const matchesGrade = paper.gradeLevel === selectedGrade || selectedGrade === 'GRADE_12';
    const matchesSubject = selectedSubject === 'All Subjects' || paper.subject.toLowerCase() === selectedSubject.toLowerCase();
    const matchesSearch = paper.title.toLowerCase().includes(searchQuery.toLowerCase()) || paper.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGrade && matchesSubject && matchesSearch;
  });

  const toggleDownload = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (downloadedIds.includes(id)) {
      setDownloadedIds(downloadedIds.filter(i => i !== id));
    } else {
      setDownloadedIds([...downloadedIds, id]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-emerald-800/80 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>ECZ Exam Archive</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Official Past Papers & Marking Schemes
          </h1>
          <p className="text-sm text-emerald-200 mt-1 max-w-xl">
            Browse verified Examinations Council of Zambia papers with complete M1/A1 marking keys for {activeGradeObj.displayName}.
          </p>
        </div>

        <div className="bg-emerald-900/80 border border-emerald-700/60 px-4 py-3 rounded-2xl text-center">
          <div className="text-xs text-emerald-300 font-medium">Available Offline</div>
          <div className="text-xl font-extrabold text-white">{downloadedIds.length} Saved Papers</div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search papers, years, topics..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="bg-slate-100 border border-slate-200 text-slate-800 text-sm font-semibold rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="All Subjects">All Subjects</option>
            {subjects.map(sub => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Papers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPapers.map((paper) => {
          const isDownloaded = downloadedIds.includes(paper.id);
          return (
            <div
              key={paper.id}
              onClick={() => onSelectPaper(paper)}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 hover:shadow-xl hover:border-emerald-300 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-extrabold text-sm shadow-xs group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      {paper.year}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider">{paper.subject}</div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {paper.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    onClick={(e) => toggleDownload(paper.id, e)}
                    className={`p-2.5 rounded-xl border transition-all ${
                      isDownloaded
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                        : 'bg-slate-50 text-slate-400 hover:text-slate-600 border-slate-200'
                    }`}
                    title={isDownloaded ? "Saved Offline" : "Download Paper"}
                  >
                    {isDownloaded ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <Download className="w-5 h-5" />}
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-slate-600">
                  <span className="flex items-center space-x-1 bg-slate-100 px-3 py-1 rounded-lg">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span>{paper.paperCode}</span>
                  </span>
                  <span className="flex items-center space-x-1 bg-slate-100 px-3 py-1 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{paper.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1 bg-slate-100 px-3 py-1 rounded-lg">
                    <Award className="w-3.5 h-3.5 text-slate-400" />
                    <span>{paper.totalMarks} Marks</span>
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-emerald-600 group-hover:text-emerald-700">
                <span>View questions & solutions ({paper.questions.length} included)</span>
                <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}

        {filteredPapers.length === 0 && (
          <div className="col-span-full bg-white rounded-3xl p-12 text-center border border-slate-200">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No Past Papers Found</h3>
            <p className="text-sm text-slate-500 mt-1">Try selecting a different subject or search filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};
