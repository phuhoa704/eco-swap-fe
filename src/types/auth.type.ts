export interface LoginResponse {
  message: string;
  success: boolean;
  data: {
    token: string;
    user: User;
  };
}

export interface RegisterResponse {
  user: User;
  token: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string | null;
}
