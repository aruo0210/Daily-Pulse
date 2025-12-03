import React, { useState } from 'react';
import { Task } from '../types';

interface AddModalProps {
  onClose: () => void;
  onSave: (title: string, subtitle: string, isTop: boolean, id?: string) => void;
  initialTask?: Task | null;
}

export const AddModal: React.FC<AddModalProps> = ({ onClose, onSave, initialTask }) => {
  const [title, setTitle] = useState(initialTask?.title || '');
  const [subtitle, setSubtitle] = useState(initialTask?.subtitle || '');
  const [isTop, setIsTop] = useState(initialTask?.isTopPriority || false);

  const isEditing = !!initialTask;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave(title, subtitle || 'General', isTop, initialTask?.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-card-light dark:bg-card-dark w-full max-w-md rounded-2xl p-6 shadow-xl animate-in slide-in-from-bottom-10 duration-300">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-primary-text dark:text-white">
            {isEditing ? 'Edit Task' : 'New Task'}
          </h3>
          <button onClick={onClose} className="text-secondary-text hover:text-primary-text">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-secondary-text mb-1">Task Name</label>
            <input 
              autoFocus
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Review marketing plan"
              className="w-full bg-background-light dark:bg-background-dark border-0 rounded-xl p-4 text-primary-text dark:text-white placeholder:text-secondary-text/50 focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-text mb-1">Details (Optional)</label>
            <input 
              type="text" 
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g., Due 5 PM · Work"
              className="w-full bg-background-light dark:bg-background-dark border-0 rounded-xl p-4 text-primary-text dark:text-white placeholder:text-secondary-text/50 focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex items-center gap-3 py-2">
             <input 
               type="checkbox" 
               id="isTop"
               checked={isTop}
               onChange={(e) => setIsTop(e.target.checked)}
               className="custom-checkbox h-5 w-5 rounded text-primary focus:ring-primary border-gray-300 dark:border-gray-600 bg-transparent"
             />
             <label htmlFor="isTop" className="text-primary-text dark:text-white font-medium cursor-pointer">Add to Top 3 Priority</label>
          </div>

          <button 
            type="submit"
            disabled={!title.trim()}
            className="mt-2 w-full bg-primary text-white font-bold py-4 rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity"
          >
            {isEditing ? 'Save Changes' : 'Create Task'}
          </button>
        </form>
      </div>
    </div>
  );
};