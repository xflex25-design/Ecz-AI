import React, { useState } from 'react';
import { ECZGradeLevel, ECZPastPaper } from './types/ecz';
import { Navbar } from './components/Navbar';
import { HomeScreen } from './screens/HomeScreen';
import { AITutorScreen } from './screens/AITutorScreen';
import { PastPapersScreen } from './screens/PastPapersScreen';
import { PastPaperViewerScreen } from './screens/PastPaperViewerScreen';
import { MockExamScreen } from './screens/MockExamScreen';
import { AIScannerScreen } from './screens/AIScannerScreen';
import { BestSixScreen } from './screens/BestSixScreen';
import { RevisionHubScreen } from './screens/RevisionHubScreen';

export function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedGrade, setSelectedGrade] = useState<ECZGradeLevel>('GRADE_12');
  const [selectedPaper, setSelectedPaper] = useState<ECZPastPaper | null>(null);

  const handleSelectPaper = (paper: ECZPastPaper) => {
    setSelectedPaper(paper);
    setCurrentTab('paper_detail');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab === 'paper_detail' ? 'papers' : currentTab}
        setCurrentTab={(tab) => {
          if (tab !== 'paper_detail') setSelectedPaper(null);
          setCurrentTab(tab);
        }}
        selectedGrade={selectedGrade}
        setSelectedGrade={setSelectedGrade}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentTab === 'home' && (
          <HomeScreen
            setCurrentTab={setCurrentTab}
            selectedGrade={selectedGrade}
            setSelectedGrade={setSelectedGrade}
          />
        )}
        {currentTab === 'tutor' && (
          <AITutorScreen selectedGrade={selectedGrade} />
        )}
        {currentTab === 'papers' && (
          <PastPapersScreen
            selectedGrade={selectedGrade}
            onSelectPaper={handleSelectPaper}
          />
        )}
        {currentTab === 'paper_detail' && selectedPaper && (
          <PastPaperViewerScreen
            paper={selectedPaper}
            onBack={() => setCurrentTab('papers')}
          />
        )}
        {currentTab === 'mock' && (
          <MockExamScreen selectedGrade={selectedGrade} />
        )}
        {currentTab === 'scanner' && (
          <AIScannerScreen selectedGrade={selectedGrade} />
        )}
        {currentTab === 'bestsix' && (
          <BestSixScreen />
        )}
        {currentTab === 'revision' && (
          <RevisionHubScreen selectedGrade={selectedGrade} />
        )}
      </main>
    </div>
  );
}

export default App;
