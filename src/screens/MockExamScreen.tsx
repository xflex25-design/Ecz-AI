import React, { useState, useEffect } from 'react';
import { ECZGradeLevel, GRADE_LEVELS, PastPaperQuestion } from '../types/ecz';
import { PAST_PAPERS } from '../data/eczData';
import confetti from 'canvas-confetti';
import { Award, Clock, CheckCircle2, AlertCircle, RotateCcw, ArrowRight, ShieldCheck } from 'lucide-react';

interface MockExamScreenProps {
  selectedGrade: ECZGradeLevel;
}

export const MockExamScreen: React.FC<MockExamScreenProps> = ({ selectedGrade }) => {
  const activeGradeObj = GRADE_LEVELS.find(g => g.id === selectedGrade) || GRADE_LEVELS[0];

  // Load questions from sample past papers
  const allQuestions: PastPaperQuestion[] = PAST_PAPERS.flatMap(p => p.questions);
  const questions = allQuestions.slice(0, 5); // 5 mock questions for simulation

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes timer

  useEffect(() => {
    if (examSubmitted) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examSubmitted]);

  const handleSelectOption = (optIdx: number) => {
    setSelectedAnswers(prev => ({ ...prev, [currentIndex]: optIdx }));
  };

  const handleSubmitExam = () => {
    setExamSubmitted(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  // Calculate score
  let correctCount = 0;
  questions.forEach((q, idx) => {
    if (selectedAnswers[idx] === q.correctAnswerIndex) {
      correctCount++;
    }
  });

  const percentage = Math.round((correctCount / questions.length) * 100);

  // ECZ Grading
  let eczGrade = 'Distinction 1';
  let gradeRemark = 'Outstanding Performance!';
  if (percentage >= 80) { eczGrade = 'Distinction 1'; gradeRemark = 'Exceptional Distinction!'; }
  else if (percentage >= 70) { eczGrade = 'Merit 3'; gradeRemark = 'Very Good Merit!'; }
  else if (percentage >= 50) { eczGrade = 'Credit 5'; gradeRemark = 'Good Credit Pass.'; }
  else if (percentage >= 40) { eczGrade = 'Pass 6'; gradeRemark = 'Pass obtained.'; }
  else { eczGrade = 'Fail 9'; gradeRemark = 'Needs improvement. GCE recommended.'; }

  if (questions.length === 0) {
    return (
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-12 text-center shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800">Mock Exam Simulator</h2>
        <p className="text-slate-500 mt-2">No mock questions available for this grade level at the moment.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Exam Header */}
      <div className="bg-gradient-to-r from-emerald-950 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-emerald-800/80 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
            <Award className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span>Timed ECZ Exam Simulator</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">Mathematics Mock Examination</h1>
          <p className="text-xs text-emerald-200 mt-1">{activeGradeObj.displayName} • Official Standard</p>
        </div>

        {!examSubmitted && (
          <div className="bg-emerald-900/90 border border-emerald-700/60 px-5 py-3 rounded-2xl flex items-center space-x-3 shadow-inner">
            <Clock className="w-6 h-6 text-yellow-400 animate-pulse" />
            <div>
              <div className="text-[10px] uppercase font-bold text-emerald-300">Time Remaining</div>
              <div className="text-xl font-mono font-extrabold text-white">{formatTime(timeLeft)}</div>
            </div>
          </div>
        )}
      </div>

      {!examSubmitted ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 text-sm font-semibold">
            <span className="text-slate-500">Question {currentIndex + 1} of {questions.length}</span>
            <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-extrabold">
              {questions[currentIndex].marks} Marks
            </span>
          </div>

          <div className="text-lg font-bold text-slate-900 leading-relaxed">
            {questions[currentIndex].questionText}
          </div>

          <div className="space-y-3 pt-2">
            {questions[currentIndex].options.map((opt, optIdx) => {
              const isSelected = selectedAnswers[currentIndex] === optIdx;
              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center space-x-3 ${
                    isSelected
                      ? 'bg-emerald-600 text-white border-emerald-600 font-bold shadow-md'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-emerald-50 hover:border-emerald-300'
                  }`}
                >
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isSelected ? 'bg-white text-emerald-900' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span className="text-sm">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            <button
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Previous
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all flex items-center space-x-2"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all flex items-center space-x-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Submit Exam</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results View */
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <Award className="w-10 h-10" />
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Mock Examination Completed!</h2>
            <p className="text-sm text-slate-500 mt-1">Examinations Council of Zambia automated scoring results</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto py-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Score</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">{correctCount} / {questions.length}</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="text-xs text-slate-500 font-medium">Percentage</div>
              <div className="text-2xl font-extrabold text-emerald-600 mt-1">{percentage}%</div>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
              <div className="text-xs text-emerald-700 font-bold">ECZ Grade</div>
              <div className="text-xl font-extrabold text-emerald-900 mt-1">{eczGrade}</div>
            </div>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 text-sm font-semibold text-emerald-900 max-w-md mx-auto">
            {gradeRemark}
          </div>

          <div className="pt-4 flex justify-center space-x-4">
            <button
              onClick={() => {
                setExamSubmitted(false);
                setCurrentIndex(0);
                setSelectedAnswers({});
                setTimeLeft(600);
              }}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-bold shadow-md transition-all flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Mock Exam</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
