export type Task = {
  readonly id: string;
  title: string;
  description?: string;
  priority: 'high' | 'medium' | 'low' | 'none';
  dueDate: string;
  status: 'todo' | 'in-progress' | 'done';
  completedSubtasks?: number;
  totalSubtasks?: number;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
};

export type Comment = {
  readonly id: string;
  author: string;
  initials: string;
  content: string;
  time: string;
  color: string;
};
