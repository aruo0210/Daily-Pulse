import React, { useState, useRef, useEffect } from 'react';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  isTopPrioritySection?: boolean;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete, onEdit, isTopPrioritySection }) => {
  const [offset, setOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const startX = useRef(0);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenu]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (showMenu) return; // Disable swipe if menu is open
    startX.current = e.touches[0].clientX;
    setIsSwiping(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSwiping || showMenu) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - startX.current;
    
    // Only allow swiping left (negative values)
    if (diff < 0) {
      // Limit swipe distance to prevent over-swiping
      setOffset(Math.max(diff, -120));
    } else {
      setOffset(0);
    }
  };

  const handleTouchEnd = () => {
    setIsSwiping(false);
    // If swiped far enough (more than 60px), snap to open position (-80px)
    // Otherwise snap back to closed (0px)
    if (offset < -60) {
      setOffset(-80);
    } else {
      setOffset(0);
    }
  };

  const handleContentClick = (e: React.MouseEvent) => {
    // If item is swiped open, tapping it should close the swipe action
    if (offset !== 0) {
      e.preventDefault();
      setOffset(0);
      return;
    }
  };

  const handleToggle = () => {
     if (offset === 0) {
       onToggle(task.id);
     }
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    onEdit(task);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    onDelete(task.id);
  };

  // Styles dependent on whether it's in the top priority section or main list
  const containerClasses = !isTopPrioritySection 
    ? 'bg-card-light dark:bg-card-dark rounded-xl shadow-sm' 
    : 'bg-transparent rounded-lg'; 
    
  // We ensure the foreground has a background color to hide the delete layer behind it
  const foregroundClasses = !isTopPrioritySection
    ? 'bg-card-light dark:bg-card-dark p-4 rounded-xl'
    : 'bg-card-light dark:bg-card-dark p-3 rounded-lg';

  return (
    <div className={`relative group ${containerClasses} ${showMenu ? 'z-50' : 'z-auto'}`}>
      {/* Delete Action Layer (Background for Swipe) */}
      <div className={`absolute inset-y-0 right-0 flex items-center justify-end w-full bg-red-500 ${!isTopPrioritySection ? 'rounded-xl' : 'rounded-lg'} px-5 overflow-hidden`}>
        <button 
          onClick={() => onDelete(task.id)}
          className="flex items-center justify-center size-10 text-white transition-transform active:scale-90"
          aria-label="Delete task"
        >
          <span className="material-symbols-outlined">delete</span>
        </button>
      </div>

      {/* Task Content Layer (Foreground) */}
      <div 
        className={`relative z-10 flex items-center gap-4 justify-between transition-transform duration-200 ease-out touch-pan-y ${foregroundClasses}`}
        style={{ transform: `translateX(${offset}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={handleContentClick}
      >
        <div className="flex items-center gap-4 overflow-hidden flex-1">
          <div className="flex size-7 items-center justify-center shrink-0">
            <input
              type="checkbox"
              checked={task.isCompleted}
              onChange={handleToggle}
              className="custom-checkbox h-6 w-6 rounded-full border-gray-300 dark:border-gray-600 border-2 bg-transparent text-primary checked:bg-primary checked:border-primary focus:ring-0 focus:ring-offset-0 focus:border-gray-300 dark:focus:border-gray-500 transition-all cursor-pointer"
            />
          </div>
          <div className="flex flex-col justify-center overflow-hidden">
            <p className={`text-primary-text dark:text-white text-base font-medium leading-normal line-clamp-1 transition-all ${task.isCompleted ? 'line-through text-secondary-text dark:text-gray-500' : ''}`}>
              {task.title}
            </p>
            <p className={`text-secondary-text dark:text-gray-400 text-sm font-normal leading-normal line-clamp-2 transition-all ${task.isCompleted ? 'line-through opacity-70' : ''}`}>
              {task.subtitle}
            </p>
          </div>
        </div>
        
        {/* Action Menu Button */}
        <div className="shrink-0 relative" ref={menuRef}>
          <button 
            onClick={handleMenuClick}
            className="text-secondary-text dark:text-gray-400 flex size-8 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <span className="material-symbols-outlined">more_vert</span>
          </button>

          {/* Dropdown Menu */}
          {showMenu && (
            <div className="absolute right-0 top-full mt-1 z-50 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden animate-in fade-in zoom-in-95 duration-100 origin-top-right">
              <button 
                onClick={handleEditClick}
                className="w-full px-4 py-3 text-left text-sm font-medium text-primary-text dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">edit</span>
                Edit
              </button>
              <div className="h-px bg-gray-100 dark:bg-gray-700"></div>
              <button 
                onClick={handleDeleteClick}
                className="w-full px-4 py-3 text-left text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">delete</span>
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};