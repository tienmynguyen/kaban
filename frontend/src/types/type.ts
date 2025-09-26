export interface Task {
  id: number;
  title: string;
  type: 'task' | 'milestone' | 'phase';
  start: string;
  end: string;
  assignee?: string;
}
