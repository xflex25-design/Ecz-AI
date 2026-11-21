import React, { useState, useRef, useEffect } from 'react';
import { ECZGradeLevel, GRADE_LEVELS, ChatMessage } from '../types/ecz';
import { getSubjectsForGrade } from '../data/eczData';
import { generateECZResponse } from '../services/gemini';
import { Sparkles, Send, Bot, User, Trash2, BookOpen, Lightbulb, HelpCircle } from 'lucide-react';

interface AITutorScreenProps {
  selectedGrade: ECZGradeLevel;
}

export const AITutorScreen: React.FC<AITutorScreenProps> = ({ selectedGrade }) => {
  const activeGradeObj = GRADE_LEVELS.find(g => g.id === selectedGrade) || GRADE_LEVELS[0];
  const subjects = getSubjectsForGrade(selectedGrade);

  const [selectedSubject, setSelectedSubject] = useState<string>(subjects[0] || 'Mathematics');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      isUser: false,
      content: `Hello! I am your **ECZ AI Study Tutor** for **${activeGradeObj.displayName}**. Ask me any question about past papers, formulas, science experiments, or essay summaries. How can I help you excel today?`,
      timestamp: Date.now()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const presetPrompts = [
    "Explain Earth Geometry in Mathematics",
    "How to solve quadratic equations step-by-step?",
    "English Paper 2: 10-point summary writing tips",
    "Biology: Photosynthesis light and dark stages",
    "Chemistry: Electrolysis discharge series"
  ];

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      isUser: true,
      content: text,
      timestamp: Date.now(),
      subjectTag: selectedSubject
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const aiReplyText = await generateECZResponse(text, selectedSubject, activeGradeObj.displayName);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        isUser: false,
        content: aiReplyText,
        timestamp: Date.now(),
        subjectTag: selectedSubject
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        isUser: false,
        content: "Sorry, I encountered an error connecting to ECZ AI. Please try again.",
        timestamp: Date.now(),
        subjectTag: selectedSubject
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)] max-w-5xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 px-6 py-4 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-700/80 flex items-center justify-center border border-emerald-500/30">
            <Sparkles className="w-5 h-5 text-teal-300" />
          </div>
          <div>
            <h2 className="font-bold text-lg flex items-center space-x-2">
              <span>ECZ AI Tutor</span>
              <span className="text-xs bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full font-medium">
                {activeGradeObj.displayName}
              </span>
            </h2>
            <p className="text-xs text-emerald-200">Examinations Council of Zambia Expert Assistant</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="bg-emerald-950/80 text-white border border-emerald-700 text-sm rounded-xl px-3 py-2 outline-none font-medium w-full sm:w-auto"
          >
            {subjects.map(sub => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>

          <button
            onClick={() => setMessages([{
              id: Date.now().toString(),
              isUser: false,
              content: `Chat cleared. Ask me any question for ${selectedSubject} (${activeGradeObj.displayName}).`,
              timestamp: Date.now()
            }])}
            className="p-2 bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 rounded-xl transition-colors"
            title="Clear Chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Preset Prompt Suggestions */}
      <div className="bg-emerald-50/70 border-b border-slate-200 px-4 py-2 flex items-center space-x-2 overflow-x-auto scrollbar-none">
        <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center space-x-1 shrink-0">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          <span>Quick Prompts:</span>
        </span>
        {presetPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="text-xs bg-white hover:bg-emerald-100 text-emerald-900 font-medium px-3 py-1.5 rounded-xl border border-emerald-200 whitespace-nowrap shadow-xs transition-colors shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${msg.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div
              className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                msg.isUser
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
              }`}
            >
              {msg.isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>

            <div
              className={`max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-3 text-sm shadow-sm leading-relaxed ${
                msg.isUser
                  ? 'bg-emerald-600 text-white rounded-tr-none'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none font-normal'
              }`}
            >
              {msg.subjectTag && !msg.isUser && (
                <div className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide mb-1">
                  Subject: {msg.subjectTag}
                </div>
              )}
              <div className="whitespace-pre-wrap">{msg.content}</div>
              <div
                className={`text-[10px] mt-1 text-right ${
                  msg.isUser ? 'text-emerald-100' : 'text-slate-400'
                }`}
              >
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-2xl bg-emerald-950 text-emerald-300 flex items-center justify-center shrink-0 shadow-sm">
              <Bot className="w-5 h-5 animate-pulse" />
            </div>
            <div className="bg-white text-slate-600 border border-slate-200 rounded-2xl rounded-tl-none px-4 py-3 text-sm shadow-sm flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce"></div>
              <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-2 h-2 rounded-full bg-emerald-600 animate-bounce [animation-delay:0.4s]"></div>
              <span className="text-xs text-slate-500 font-medium ml-2">ECZ AI is formulating step-by-step marking scheme...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="p-4 bg-white border-t border-slate-200">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Ask ECZ AI about ${selectedSubject} (${activeGradeObj.displayName})...`}
            className="flex-1 bg-slate-100 border border-slate-200 rounded-2xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-5 py-3 rounded-2xl font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
