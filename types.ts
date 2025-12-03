export interface Task {
  id: string;
  title: string;
  subtitle: string;
  isCompleted: boolean;
  isTopPriority: boolean;
}

export type ViewMode = 'HOME' | 'FOCUS';
