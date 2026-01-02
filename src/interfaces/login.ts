export interface SuccessLoginResponseI {
  message: string;
  user: UserResponseI;
  token: string;
}

export interface ErrorLoginResponseI {
  message: string;
  statusMsg: string;
}

export interface UserResponseI {
  id: string;
  name: string;
  email: string;
  role: string;
}
