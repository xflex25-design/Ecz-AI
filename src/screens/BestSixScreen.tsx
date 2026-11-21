import React, { useState } from 'react';
import { SubjectGradeInput, BestSixResult } from '../types/ecz';
import { GRADE_12_SUBJECTS, calculateBestSix } from '../data/eczData';
import { GraduationCap, Award, Plus, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';

export const BestSixScreen: React.FC = () => {
  const [inputs, setInputs] = useState<SubjectGradeInput[]>([
    { subjectName: 'Mathematics', gradeValue: 1 },
    { subjectName: 'English', gradeValue: 2 },
    { subjectName: 'Biology', gradeValue: 1 },
    { subjectName: 'Chemistry (5070)', gradeValue: 2 },
    { subjectName: 'Physics (5054)', gradeValue: 2 },
    { subjectName: 'Civic Education', gradeValue: 1 }
  ]);

  const [newSubject, setNewSubject] = useState(GRADE_12_SUBJECTS[6]);
  const [newGrade, setNewGrade] = useState(3);

  const handleAddSubject = () => {
    if (inputs.some(i => i.subjectName === newSubject)) return;
    setInputs([...inputs, { subjectName: newSubject, gradeValue: newGrade }]);
  };

  const handleRemove = (index: number) => {
    setInputs(inputs.filter((_, idx) => idx !== index));
  };

  const result: BestSixResult = calculateBestSix(inputs);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-md">
        <div className="inline-flex items-center space-x-2 bg-emerald-800/80 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          <GraduationCap className="w-3.5 h-3.5 text-teal-300" />
          <span>UNZA & CBU University Admission</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Best Six Points Calculator</h1>
        <p className="text-sm text-emerald-200 mt-1 max-w-xl">
          Enter your ECZ Grade 12 subject grades (1 = Distinction, 9 = Fail). The system automatically calculates your Best Six aggregate points for university entrance eligibility.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Add Subject & Inputs */}
        <div className="md:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-6">
          <h2 className="text-lg font-bold text-slate-900">Your Exam Grades (1 to 9)</h2>

          {/* Add Form */}
          <div className="flex flex-wrap sm:flex-nowrap gap-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <select
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold outline-none"
            >
              {GRADE_12_SUBJECTS.map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>

            <select
              value={newGrade}
              onChange={(e) => setNewGrade(Number(e.target.value))}
              className="w-24 bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold outline-none text-center"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(g => (
                <option key={g} value={g}>Grade {g}</option>
              ))}
            </select>

            <button
              onClick={handleAddSubject}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-xl font-bold text-sm shadow-sm flex items-center space-x-1 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>

          {/* Subjects Table */}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {inputs.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-sm font-bold text-slate-800">{item.subjectName}</span>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-xl text-xs font-extrabold ${
                    item.gradeValue <= 2 ? 'bg-emerald-100 text-emerald-800' :
                    item.gradeValue <= 6 ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                  }`}>
                    Grade {item.gradeValue} ({item.gradeValue <= 2 ? 'Distinction' : item.gradeValue <= 6 ? 'Credit/Pass' : 'Fail'})
                  </span>
                  <button
                    onClick={() => handleRemove(idx)}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Results Summary Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">Best Six Aggregate</h2>

            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 text-center space-y-2">
              <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Total Best 6 Points</div>
              <div className="text-4xl font-extrabold text-emerald-900">{result.totalPoints}</div>
              <p className="text-xs text-emerald-700 font-medium">{result.qualificationLevel}</p>
            </div>

            <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-xs font-bold text-slate-700">University Eligibility:</div>
              <p className="text-xs text-slate-600 leading-relaxed">{result.eligibilitySummary}</p>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 text-center">
            Calculated according to Examinations Council of Zambia (ECZ) point ranking (Grade 1 = 1 pt, Grade 6 = 6 pts).
          </div>
        </div>
      </div>
    </div>
  );
};
