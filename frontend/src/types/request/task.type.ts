import { TaskStatusType } from '@/constants';

export type CreateTaskBodyType = {
  name: string;
  description: string;
  start: Date;
  end: Date;
};

export type UpdateTaskBodyType = {
  name?: string;
  description?: string;
  start?: Date;
  end?: Date;
  status?: TaskStatusType;
};

export type ChangeTaskStatusBodyType = {
  status: TaskStatusType;
};

export type AssignTaskBodyType = {
  userId: number;
};
