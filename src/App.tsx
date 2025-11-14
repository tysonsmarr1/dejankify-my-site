import React, { useState } from 'react';
import { sampleAnalyses } from './data';
import Sidebar from './components/Sidebar/Sidebar';
import MainContent from './components/MainContent/MainContent';

const App: React.FC = () => {
  const [analyses] = useState(sampleAnalyses);
  const [activeId, setActiveId] = useState(1);
  const [urlInput, setUrlInput] = useState('');

  const activeAnalysis = analyses.find((a) => a.id === activeId);

  const handleAnalyze = () => {
    if (urlInput.trim()) {
      alert(`Analyzing: ${urlInput}`);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        analyses={analyses}
        activeId={activeId}
        onSelectAnalysis={setActiveId}
        urlInput={urlInput}
        setUrlInput={setUrlInput}
        onAnalyze={handleAnalyze}
      />
      <MainContent analysis={activeAnalysis} />
    </div>
  );
};

export default App;