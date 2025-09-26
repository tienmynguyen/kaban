export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  status: 'backlog' | 'todo' | 'in-progress' | 'done';
  assignees: {
    id: string;
    name: string;
    avatar: string;
  }[];
}

export interface Column {
  id: string;
  title: string;
  status: Task['status'];
}
