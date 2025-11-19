import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Menu, X, Moon, Sun, Info, Code2, BarChart3 } from 'lucide-react';
import { AlgorithmType, AlgorithmCategory, VisualizationState, AlgorithmInfo } from './types';
import { ALGORITHM_INFO, ALGORITHM_CATEGORIES } from './constants';
import { generateSteps } from './utils/generators';
import Controls from './components/Controls';
import Visualizer from './components/Visualizer';

const App = () => {
  // --- State ---
  const [selectedAlgo, setSelectedAlgo] = useState<AlgorithmType>(AlgorithmType.BubbleSort);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Playback State
  const [steps, setSteps] = useState<VisualizationState[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(500); // ms delay
  
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // --- Initialization ---
  useEffect(() => {
    // Load Theme
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Reset algorithm when selection changes
  useEffect(() => {
    handleReset();
  }, [selectedAlgo]);

  // --- Handlers ---

  const handleReset = () => {
    setIsPlaying(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    
    // Generate new steps
    const newSteps = generateSteps(selectedAlgo);
    setSteps(newSteps);
    setCurrentStepIndex(0);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const stepForward = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      setIsPlaying(false);
    }
  };

  const stepBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  // --- Loop ---
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setTimeout(() => {
        if (currentStepIndex < steps.length - 1) {
          setCurrentStepIndex(prev => prev + 1);
        } else {
          setIsPlaying(false);
        }
      }, speed);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // Intentionally omit 'speed' from dependencies.
    // This prevents the timer from being cleared/reset constantly while dragging the slider.
    // The new speed will automatically be picked up in the NEXT step.
  }, [isPlaying, currentStepIndex, steps.length]);

  // --- Helpers ---
  const currentAlgoInfo: AlgorithmInfo = ALGORITHM_INFO[selectedAlgo];
  const currentState = steps[currentStepIndex] || null;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      
      {/* Sidebar Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-72 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}>
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-primary-600 dark:text-primary-400">
            <Code2 /> AlgoViz
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-1">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {Object.entries(ALGORITHM_CATEGORIES).map(([category, algos]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">{category}</h3>
              <div className="space-y-1">
                {algos.map((algo) => (
                  <button
                    key={algo}
                    onClick={() => {
                      setSelectedAlgo(algo as AlgorithmType);
                      if (window.innerWidth < 768) setIsSidebarOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedAlgo === algo 
                        ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 font-medium' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-700">
           <button 
             onClick={() => setIsDarkMode(!isDarkMode)}
             className="flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
           >
             {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
             {isDarkMode ? '亮色模式' : '暗色模式'}
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center px-4 justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg md:hidden"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-semibold text-lg">{selectedAlgo}</h1>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <BarChart3 size={16} />
            <span className="hidden sm:inline">复杂度:</span> 
            <span className="font-mono text-primary-600 dark:text-primary-400">{currentAlgoInfo.timeComplexity.average}</span>
          </div>
        </header>

        {/* Canvas Area */}
        <div className="flex-1 bg-slate-100 dark:bg-slate-900/50 p-4 overflow-hidden relative flex flex-col">
          <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden relative">
            {/* Status Overlay */}
            <div className="absolute top-4 left-4 z-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 text-sm font-medium">
              {currentState?.data.description || "准备就绪"}
            </div>
            
            <Visualizer state={currentState} algoType={selectedAlgo} speed={speed} />
          </div>
        </div>

        {/* Bottom Panel */}
        <div className="flex-shrink-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 p-4 flex flex-col xl:flex-row gap-4">
          
          {/* Controls - Takes full width on mobile/tablet, left side on large screens */}
          <div className="flex-1">
             <Controls 
               isPlaying={isPlaying}
               onPlayPause={togglePlay}
               onReset={handleReset}
               onStepForward={stepForward}
               onStepBack={stepBack}
               speed={speed}
               setSpeed={setSpeed}
               currentStep={currentStepIndex}
               totalSteps={steps.length}
             />
          </div>

          {/* Info Panel - Takes full width on mobile/tablet, right side on large screens */}
          <div className="xl:w-96 bg-slate-50 dark:bg-slate-900/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700 overflow-y-auto max-h-40 xl:max-h-full text-sm">
            <div className="flex items-start gap-3 mb-2">
              <div className="p-1.5 bg-primary-100 dark:bg-primary-900/50 rounded-lg text-primary-600 dark:text-primary-400 mt-0.5">
                <Info size={16} />
              </div>
              <div>
                <h4 className="font-semibold mb-1">算法说明</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {currentAlgoInfo.description}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
               <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">最坏情况</span>
                  <p className="font-mono text-red-500">{currentAlgoInfo.timeComplexity.worst}</p>
               </div>
               <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">最佳情况</span>
                  <p className="font-mono text-emerald-500">{currentAlgoInfo.timeComplexity.best}</p>
               </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;