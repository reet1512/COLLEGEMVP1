export interface Note {
  _id: string;
  userId: string;
  title: string;
  body: string;
  isOCR: boolean;
  createdAt: string; // ISO string for storage
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}