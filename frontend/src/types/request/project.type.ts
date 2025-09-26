import { ProjectRoleType, ProjectStatusType } from '@/constants';

export type CreateProjectBodyType = {
  name: string;
  description: string;
  type?: string;
  colorCode?: string;
  image?: string;
  start: Date;
  end: Date;
};

export type UpdateProjectBodyType = {
  name?: string;
  description?: string;
  type?: string;
  colorCode?: string;
  image?: string;
  start?: Date;
  end?: Date;
  status?: ProjectStatusType;
};

export type AddMemberBodyType = {
  email: string;
  role: ProjectRoleType;
};

export type UpdateMemberRoleBodyType = {
  role: ProjectRoleType;
};

export type ChangeProjectStatusBodyType = {
  status: ProjectStatusType;
};
