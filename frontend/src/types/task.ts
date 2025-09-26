export type Priority = 'high' | 'medium' | 'low';
export type Status = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignee: {
    id: string;
    name: string;
    avatar?: string;
  };
  dueDate: string;
  project: string;
  statusBeforeDone?: 'todo' | 'in-progress';
}
