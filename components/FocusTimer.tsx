import React, { useState, useEffect } from 'react';
import { Task } from '../types';

interface FocusTimerProps {
  tasks: Task[];
  onExit: () => void;
  onCompleteTask: (id: string) => void;
}

export const FocusTimer: React.FC<FocusTimerProps> = ({ tasks, onExit, onCompleteTask }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isActive, setIsActive] = useState(false);

  // Get the first uncompleted top priority task, or just the first uncompleted task
  const currentTask = tasks.find(t => t.isTopPriority && !t.isCompleted) || tasks.find(t => !t.isCompleted);

  useEffect(() => {
    let interval: any;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);

  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark p-6 relative">
      <button 
        onClick={onExit}
        className="absolute top-6 left-6 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        <span className="material-symbols-outlined text-primary-text dark:text-white">arrow_back</span>
      </button>

      <div className="flex-grow flex flex-col items-center justify-center text-center gap-8">
        <div className="relative">
           {/* Decorative circle background */}
           <div className={`absolute inset-0 rounded-full blur-3xl opacity-20 ${isActive ? 'bg-primary' : 'bg-gray-400'}`}></div>
           
           <div className="relative z-10 text-[80px] font-bold text-primary-text dark:text-white font-display tabular-nums tracking-tighter">
             {formatTime(timeLeft)}
           </div>
        </div>

        <div className="max-w-xs">
          <p className="text-secondary-text dark:text-gray-400 text-sm uppercase tracking-wider font-bold mb-2">Current Focus</p>
          <h2 className="text-2xl font-bold text-primary-text dark:text-white leading-tight">
            {currentTask ? currentTask.title : "All tasks completed!"}
          </h2>
          {currentTask && (
             <p className="text-secondary-text mt-2">{currentTask.subtitle}</p>
          )}
        </div>

        <div className="flex gap-4 mt-8">
          <button 
            onClick={toggleTimer}
            className={`h-16 px-8 rounded-full text-xl font-bold text-white shadow-lg transition-transform active:scale-95 flex items-center gap-2 ${isActive ? 'bg-red-500' : 'bg-primary'}`}
          >
            <span className="material-symbols-outlined text-3xl">{isActive ? 'pause' : 'play_arrow'}</span>
            {isActive ? 'Pause' : 'Start'}
          </button>
        </div>
      </div>
      
      {currentTask && (
        <button 
          onClick={() => onCompleteTask(currentTask.id)}
          className="mb-10 w-full py-4 rounded-xl border-2 border-primary/20 text-primary dark:text-primary-text dark:text-sky-300 font-bold hover:bg-primary/5 transition-colors"
        >
          Mark as Completed
        </button>
      )}
    </div>
  );
};