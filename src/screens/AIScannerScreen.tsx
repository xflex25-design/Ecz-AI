import React, { useState } from 'react';
import { ECZGradeLevel, GRADE_LEVELS } from '../types/ecz';
import { getSubjectsForGrade } from '../data/eczData';
import { generateECZMultimodalResponse } from '../services/gemini';
import { Camera, Upload, Sparkles, FileText, CheckCircle2, Bot, Loader2 } from 'lucide-react';

interface AIScannerScreenProps {
  selectedGrade: ECZGradeLevel;
}

export const AIScannerScreen: React.FC<AIScannerScreenProps> = ({ selectedGrade }) => {
  const activeGradeObj = GRADE_LEVELS.find(g => g.id === selectedGrade) || GRADE_LEVELS[0];
  const subjects = getSubjectsForGrade(selectedGrade);

  const [selectedSubject, setSelectedSubject] = useState(subjects[0] || 'Mathematics');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
      setAnalysisResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleRunScanAnalysis = async () => {
    if (!imagePreview) return;
    setIsAnalyzing(true);
    try {
      const response = await generateECZMultimodalResponse(
        imagePreview,
        "Analyze this scanned ECZ exam question. Provide complete step-by-step working, formula, marking scheme allocation (M1, A1), and final answer.",
        selectedSubject,
        activeGradeObj.displayName
      );
      setAnalysisResult(response);
    } catch (e) {
      setAnalysisResult("Unable to process image. Please try uploading another exam photo.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 to-teal-900 rounded-3xl p-6 sm:p-8 text-white shadow-md">
        <div className="inline-flex items-center space-x-2 bg-emerald-800/80 text-emerald-200 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          <Camera className="w-3.5 h-3.5 text-teal-300" />
          <span>Optical OCR & AI Solver</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">AI Question Scanner</h1>
        <p className="text-sm text-emerald-200 mt-1 max-w-xl">
          Snap or upload any past paper or textbook question. ECZ AI instantly recognizes formulas and provides step-by-step marking scheme solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">1. Select Subject & Upload Image</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Subject</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {subjects.map(sub => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              {/* Upload Box */}
              <div className="border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-2xl p-6 text-center relative transition-colors cursor-pointer bg-slate-50">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                {imagePreview ? (
                  <div className="space-y-2">
                    <img src={imagePreview} alt="Uploaded exam question" className="max-h-48 mx-auto rounded-xl shadow-sm object-contain" />
                    <div className="text-xs font-bold text-emerald-700">Click or drag to replace image</div>
                  </div>
                ) : (
                  <div className="space-y-3 py-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div className="text-sm font-bold text-slate-800">Click to upload photo or screenshot</div>
                    <p className="text-xs text-slate-500">Supports JPG, PNG of exam papers & textbook problems</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleRunScanAnalysis}
            disabled={!imagePreview || isAnalyzing}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-3.5 rounded-2xl font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Scanning & Solving Question...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Solve with ECZ AI</span>
              </>
            )}
          </button>
        </div>

        {/* Results Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center space-x-2">
            <Bot className="w-5 h-5 text-emerald-600" />
            <span>AI Solution & Marking Scheme</span>
          </h2>

          <div className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl p-4 overflow-y-auto max-h-[420px]">
            {analysisResult ? (
              <div className="text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                {analysisResult}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-400">
                <FileText className="w-12 h-12 mb-2 text-slate-300" />
                <div className="text-sm font-semibold">No question scanned yet</div>
                <p className="text-xs text-slate-400 mt-1">Upload a photo on the left and click "Solve with ECZ AI"</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
