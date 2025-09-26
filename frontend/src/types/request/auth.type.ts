export type LoginBodyType = {
  email: string; 
  password: string; 
};

export type RegisterBodyType = {
  email: string; 
  password: string; 
  confirmPassword: string; 
  name: string; 
};

export type LogoutBodyType = {
  refreshToken: string 
};

export type GetTokenBodyType = {
  refreshToken: string 
};