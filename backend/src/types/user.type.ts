export type NewUserType = {
  email: string;
  password: string;
  name: string;
  image?: string;
}

export type UpdateUserType = Partial<NewUserType>