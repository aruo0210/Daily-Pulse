import React, { useState, useEffect } from 'react';
import { Task, ViewMode } from './types';
import { INITIAL_TASKS } from './constants';
import { TaskItem } from './components/TaskItem';
import { FocusTimer } from './components/FocusTimer';
import { AddModal } from './components/AddModal';
import { ConfirmModal } from './components/ConfirmModal';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [viewMode, setViewMode] = useState<ViewMode>('HOME');
  
  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDeleteId, setTaskToDeleteId] = useState<string | null>(null);

  const [darkMode, setDarkMode] = useState(false);

  // Initialize Dark Mode based on user preference
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    ));
  };

  const handleSaveTask = (title: string, subtitle: string, isTopPriority: boolean, id?: string) => {
    if (id) {
      // Update existing task
      setTasks(prev => prev.map(task => 
        task.id === id 
          ? { ...task, title, subtitle, isTopPriority } 
          : task
      ));
    } else {
      // Create new task
      const newTask: Task = {
        id: Date.now().toString(),
        title,
        subtitle,
        isCompleted: false,
        isTopPriority
      };
      setTasks(prev => [newTask, ...prev]);
    }
    setEditingTask(null);
  };

  const confirmDeleteTask = () => {
    if (taskToDeleteId) {
      setTasks(prev => prev.filter(task => task.id !== taskToDeleteId));
      setTaskToDeleteId(null);
    }
  };

  const requestDeleteTask = (id: string) => {
    setTaskToDeleteId(id);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setShowAddModal(true);
  };

  const openAddModal = () => {
    setEditingTask(null);
    setShowAddModal(true);
  };

  const topPriorityTasks = tasks.filter(t => t.isTopPriority);
  const otherTasks = tasks.filter(t => !t.isTopPriority);

  if (viewMode === 'FOCUS') {
    return (
      <FocusTimer 
        tasks={tasks} 
        onExit={() => setViewMode('HOME')} 
        onCompleteTask={toggleTask}
      />
    );
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark group/design-root transition-colors duration-300">
      <div className="flex-grow pb-28">
        
        {/* Header Section */}
        <div className="flex flex-col gap-2 bg-background-light dark:bg-background-dark p-4 pb-2 sticky top-0 z-10 transition-colors duration-300">
          <div className="flex h-12 items-center justify-between">
            <div className="flex size-12 shrink-0 items-center">
              <div 
                className="aspect-square size-10 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm" 
                style={{ backgroundImage: 'url("https://picsum.photos/100/100")' }}
                role="img"
                aria-label="User avatar"
              />
            </div>
            <div className="flex w-auto items-center justify-end gap-2">
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="flex size-10 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <span className="material-symbols-outlined text-secondary-text dark:text-gray-400">
                  {darkMode ? 'light_mode' : 'dark_mode'}
                </span>
              </button>
              <button className="flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg bg-transparent text-primary-text dark:text-gray-200">
                <span className="material-symbols-outlined text-secondary-text dark:text-gray-400" style={{ fontSize: '28px' }}>notifications</span>
              </button>
            </div>
          </div>
          <p className="text-secondary-text dark:text-gray-400 text-base font-medium leading-normal pt-1 uppercase tracking-wide text-xs">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
          <p className="text-primary-text dark:text-white tracking-tight text-[32px] font-bold leading-tight">
            Good morning, Alex!
          </p>
        </div>

        {/* Focus Mode Entry Point */}
        <div className="px-4 py-4">
          <button 
            onClick={() => setViewMode('FOCUS')}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary/10 dark:bg-primary/20 p-4 text-primary dark:text-primary-text dark:text-sky-300 active:scale-[0.98] transition-transform"
          >
            <span className="material-symbols-outlined">timer</span>
            <span className="text-base font-bold">Start Focus Mode</span>
          </button>
        </div>

        {/* Top 3 Tasks Section */}
        <div className="flex flex-col gap-3 px-4">
          <div className="flex justify-between items-end">
            <h3 className="text-primary-text dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] pt-2">
              Top Priorities
            </h3>
            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">
              {topPriorityTasks.filter(t => !t.isCompleted).length} LEFT
            </span>
          </div>
          
          <div className="flex flex-col gap-1 rounded-2xl bg-card-light dark:bg-card-dark p-2 shadow-sm border border-gray-100 dark:border-gray-800">
            {topPriorityTasks.length > 0 ? (
              topPriorityTasks.map(task => (
                <TaskItem 
                  key={task.id} 
                  task={task} 
                  onToggle={toggleTask} 
                  onDelete={requestDeleteTask}
                  onEdit={openEditModal}
                  isTopPrioritySection={true}
                />
              ))
            ) : (
               <div className="p-6 text-center text-secondary-text">
                 No top priorities yet. Add one!
               </div>
            )}
          </div>
        </div>

        {/* All Tasks Section */}
        <div className="flex flex-col gap-3 px-4 mt-6">
           <h3 className="text-primary-text dark:text-white text-xl font-bold leading-tight tracking-[-0.015em] pt-2">
              Today's List
           </h3>
           <div className="flex flex-col gap-3">
              {otherTasks.length > 0 ? (
                otherTasks.map(task => (
                  <TaskItem 
                    key={task.id} 
                    task={task} 
                    onToggle={toggleTask} 
                    onDelete={requestDeleteTask}
                    onEdit={openEditModal}
                    isTopPrioritySection={false}
                  />
                ))
              ) : (
                 <div className="text-center p-8 text-secondary-text italic">
                    You're all caught up!
                 </div>
              )}
           </div>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-6 right-6 z-20">
          <button 
            onClick={openAddModal}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '32px', fontWeight: 500 }}>add</span>
          </button>
        </div>
      </div>

      {/* Edit/Add Modal */}
      {showAddModal && (
        <AddModal 
          onClose={() => setShowAddModal(false)} 
          onSave={handleSaveTask} 
          initialTask={editingTask}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!taskToDeleteId}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        onConfirm={confirmDeleteTask}
        onCancel={() => setTaskToDeleteId(null)}
      />
    </div>
  );
};

export default App;