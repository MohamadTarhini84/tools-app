import api from "./client";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  firstname: string;
  lastname: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: string;
}

export interface AuthResponse {
  token: string;
}

export const login = (data: LoginPayload) =>
  api.post<AuthResponse>("/users/login", data);

export const register = (data: RegisterPayload) =>
  api.post("/users/create", data);

export const getProfile = () => api.get("/users/get");
