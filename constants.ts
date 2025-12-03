import { Task } from "./types";

export const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Finalize Q4 report slides',
    subtitle: 'Due 11:00 AM・Work',
    isCompleted: false,
    isTopPriority: true,
  },
  {
    id: '2',
    title: 'Design new app onboarding flow',
    subtitle: 'Due 3:00 PM・Work',
    isCompleted: false,
    isTopPriority: true,
  },
  {
    id: '3',
    title: 'Call the dental clinic',
    subtitle: 'Personal',
    isCompleted: false,
    isTopPriority: true,
  },
  {
    id: '4',
    title: 'Grocery shopping for the week',
    subtitle: 'Errands',
    isCompleted: false,
    isTopPriority: false,
  },
  {
    id: '5',
    title: 'Pick up dry cleaning',
    subtitle: 'Completed',
    isCompleted: true,
    isTopPriority: false,
  }
];
