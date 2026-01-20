import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import EEGViewer from './components/EEGViewer';
import LearningPanel from './components/LearningPanel';
import BrainVisualization from './components/BrainVisualization';
import { MODULES } from './data/modules';
import './styles/App.css';

function App() {
  const [currentModule, setCurrentModule] = useState(0);
  const [montage, setMontage] = useState('Longitudinal Bipolar');
  const [amplitude, setAmplitude] = useState(50);
  const [lowFilter, setLowFilter] = useState(1);
  const [highFilter, setHighFilter] = useState(70);
  const [timePosition, setTimePosition] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [completedModules, setCompletedModules] = useState(new Set());

  const module = MODULES[currentModule];

  const handleQuizAnswer = (index) => {
    setSelectedAnswer(index);
  };

  const checkAnswer = () => {
    setShowFeedback(true);
    if (selectedAnswer === module.content.quiz?.correct) {
      const newCompleted = new Set(completedModules);
      newCompleted.add(currentModule);
      setCompletedModules(newCompleted);
    }
  };

  const nextModule = () => {
    if (currentModule < MODULES.length - 1) {
      setCurrentModule(currentModule + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setTimePosition(0);
    }
  };

  const selectModule = (index) => {
    setCurrentModule(index);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setTimePosition(0);
  };

  return (
    <div className="app-container">
      <Header completedModules={completedModules} totalModules={MODULES.length} />
      
      <div className="main-layout">
        <Sidebar
          currentModule={currentModule}
          modules={MODULES}
          completedModules={completedModules}
          onSelectModule={selectModule}
          montage={montage}
          setMontage={setMontage}
          amplitude={amplitude}
          setAmplitude={setAmplitude}
          lowFilter={lowFilter}
          setLowFilter={setLowFilter}
          highFilter={highFilter}
          setHighFilter={setHighFilter}
        />
        
        <main className="main-content">
          <BrainVisualization montage={montage} currentModule={module} />
          
          <EEGViewer
            montage={montage}
            amplitude={amplitude}
            lowFilter={lowFilter}
            highFilter={highFilter}
            timePosition={timePosition}
            setTimePosition={setTimePosition}
            artifactType={module.artifactType}
          />
          
          <LearningPanel
            module={module}
            selectedAnswer={selectedAnswer}
            showFeedback={showFeedback}
            onQuizAnswer={handleQuizAnswer}
            onCheckAnswer={checkAnswer}
            onNextModule={nextModule}
            isLastModule={currentModule === MODULES.length - 1}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
