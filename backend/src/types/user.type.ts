export type NewUserType = {
  email: string;
  password: string;
  name: string;
  image?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type UpdateUserType = {
  id: number;
  email?: string;
  password?: string;
  name?: string;
  image?: string;
  createdAt?: Date;
  updatedAt?: Date;
}