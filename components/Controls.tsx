import React from 'react';
import { Play, Pause, RotateCcw, SkipForward, SkipBack } from 'lucide-react';

interface ControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onStepForward: () => void;
  onStepBack: () => void;
  speed: number;
  setSpeed: (s: number) => void;
  currentStep: number;
  totalSteps: number;
}

const Controls: React.FC<ControlsProps> = ({
  isPlaying,
  onPlayPause,
  onReset,
  onStepForward,
  onStepBack,
  speed,
  setSpeed,
  currentStep,
  totalSteps
}) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row gap-4 items-center justify-between">
      
      {/* Progress Bar */}
      <div className="w-full md:w-1/3 flex flex-col gap-1">
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>进度</span>
          <span>{Math.round((currentStep / (totalSteps || 1)) * 100)}%</span>
        </div>
        <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary-500 transition-all duration-200" 
            style={{ width: `${(currentStep / (totalSteps || 1)) * 100}%` }}
          />
        </div>
      </div>

      {/* Playback Buttons */}
      <div className="flex items-center gap-2">
        <button 
          onClick={onStepBack}
          disabled={currentStep <= 0}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg disabled:opacity-50 transition-colors"
        >
          <SkipBack size={20} />
        </button>
        
        <button 
          onClick={onPlayPause}
          className="p-3 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg hover:shadow-primary-500/30 transition-all"
        >
          {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          onClick={onStepForward}
          disabled={currentStep >= totalSteps - 1}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg disabled:opacity-50 transition-colors"
        >
          <SkipForward size={20} />
        </button>

        <button 
          onClick={onReset}
          className="p-2 ml-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
        >
          <RotateCcw size={20} />
        </button>
      </div>

      {/* Speed Control */}
      <div className="flex items-center gap-3 md:w-1/3 justify-end">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">速度</span>
        <input 
          type="range" 
          min="50" 
          max="1000" 
          step="10"
          value={1050 - speed} // Invert so right is faster
          onChange={(e) => setSpeed(1050 - parseInt(e.target.value))}
          className="w-32 accent-primary-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Controls;