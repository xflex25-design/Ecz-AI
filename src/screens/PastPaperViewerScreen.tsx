import React, { useState } from 'react';
import { ECZPastPaper, PastPaperQuestion } from '../types/ecz';
import { ArrowLeft, CheckCircle, HelpCircle, Award, FileText, Clock, ChevronRight, Check, X } from 'lucide-react';

interface PastPaperViewerScreenProps {
  paper: ECZPastPaper;
  onBack: () => void;
}

export const PastPaperViewerScreen: React.FC<PastPaperViewerScreenProps> = ({ paper, onBack }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showMarkingScheme, setShowMarkingScheme] = useState<Record<string, boolean>>({});

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const toggleSolution = (questionId: string) => {
    setShowMarkingScheme(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Top Navigation */}
      <button
        onClick={onBack}
        className="inline-flex items-center space-x-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Past Papers</span>
      </button>

      {/* Paper Header Card */}
      <div className="bg-gradient-to-r from-emerald-950 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-xs bg-emerald-800 text-emerald-200 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
            {paper.subject}
          </span>
          <span className="text-xs bg-teal-800 text-teal-200 px-3 py-1 rounded-full font-semibold">
            {paper.paperCode} ({paper.year})
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{paper.title}</h1>
        <p className="text-sm text-emerald-100 mt-2 leading-relaxed">{paper.instructions}</p>

        <div className="mt-6 pt-4 border-t border-emerald-800/80 flex flex-wrap gap-6 text-xs font-semibold text-emerald-200">
          <div className="flex items-center space-x-1.5">
            <Clock className="w-4 h-4 text-teal-300" />
            <span>Duration: {paper.duration}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Award className="w-4 h-4 text-teal-300" />
            <span>Total Marks: {paper.totalMarks}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <FileText className="w-4 h-4 text-teal-300" />
            <span>{paper.questions.length} Exam Questions Loaded</span>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {paper.questions.map((q, qIndex) => {
          const userSelected = selectedAnswers[q.id];
          const isRevealed = showMarkingScheme[q.id];
          const isCorrect = userSelected === q.correctAnswerIndex;

          return (
            <div key={q.id} className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <span className="bg-emerald-100 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-xl">
                    {q.questionNumber}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                    {q.topic}
                  </span>
                </div>
                <span className="text-xs font-extrabold bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
                  {q.marks} Marks
                </span>
              </div>

              <div className="text-base font-semibold text-slate-900 leading-relaxed mb-6">
                {q.questionText}
              </div>

              {/* Multiple Choice Options */}
              {q.options && q.options.length > 0 && (
                <div className="space-y-3 mb-6">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userSelected === optIdx;
                    const isTheCorrect = q.correctAnswerIndex === optIdx;

                    let btnStyle = "bg-slate-50 border-slate-200 text-slate-800 hover:bg-emerald-50/50 hover:border-emerald-300";
                    if (isSelected) {
                      btnStyle = isTheCorrect
                        ? "bg-emerald-50 border-emerald-500 text-emerald-900 font-bold shadow-xs"
                        : "bg-red-50 border-red-300 text-red-900 font-bold";
                    } else if (userSelected !== undefined && isTheCorrect) {
                      btnStyle = "bg-emerald-50/60 border-emerald-300 text-emerald-900 font-semibold";
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${btnStyle}`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-xs font-bold shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span className="text-sm">{opt}</span>
                        </div>
                        {isSelected && (
                          isTheCorrect ? (
                            <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                          ) : (
                            <X className="w-5 h-5 text-red-600 shrink-0" />
                          )
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Marking Scheme Toggle */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  onClick={() => toggleSolution(q.id)}
                  className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-4 py-2.5 rounded-xl border border-emerald-200 transition-all shadow-xs"
                >
                  <HelpCircle className="w-4 h-4 text-emerald-600" />
                  <span>{isRevealed ? "Hide Marking Scheme" : "View ECZ Marking Scheme & Solution"}</span>
                </button>

                {q.correctAnswerIndex !== undefined && userSelected !== undefined && (
                  <span className={`text-xs font-bold ${isCorrect ? 'text-emerald-600' : 'text-red-600'}`}>
                    {isCorrect ? 'Correct Answer!' : 'Incorrect. Check solution below.'}
                  </span>
                )}
              </div>

              {/* Revealed Solution Box */}
              {isRevealed && (
                <div className="mt-6 bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      Examinations Council of Zambia Official Marking Key
                    </span>
                    <span className="text-xs font-extrabold bg-emerald-700 text-white px-3 py-1 rounded-full">
                      Answer: {q.markingSchemeAnswer}
                    </span>
                  </div>

                  {q.steps && q.steps.length > 0 && (
                    <div className="space-y-2 mt-3">
                      <div className="text-xs font-bold text-slate-700">Mark Breakdown (M1, A1, B1):</div>
                      {q.steps.map((step) => (
                        <div key={step.stepNumber} className="bg-white p-3 rounded-xl border border-emerald-100 flex items-start justify-between text-xs">
                          <div>
                            <span className="font-bold text-emerald-900">Step {step.stepNumber}: {step.title}</span>
                            <div className="font-mono text-slate-700 mt-1">{step.working}</div>
                          </div>
                          <span className="bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-md shrink-0">
                            {step.markCode}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="text-xs text-slate-700 whitespace-pre-wrap leading-relaxed pt-2 border-t border-emerald-200/60">
                    <span className="font-bold text-slate-900">Detailed Explanation:</span><br />
                    {q.stepByStepExplanation}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
