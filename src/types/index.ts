export type Role = 'admin' | 'prof' | 'student';

export interface User {
  id: string;
  id_number: string;
  email: string;
  role: Role;
  name?: string;
  avatar?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginRequest {
  id_number_or_email: string;
  password: string;
}

export interface RegisterRequest {
  id_number: string;
  email: string;
  password: string;
  role: Role;
}

export interface Session {
  id: string;
  title: string;
  room: string;
  start_time: string;
  end_time: string;
  qr_token?: string;
}

export interface QRValidationResponse {
  valid: boolean;
  session_id?: string;
  message?: string;
}

export interface FaceVerificationResponse {
  verified: boolean;
  score: number;
  message?: string;
}

export interface PresenceResponse {
  success: boolean;
  message: string;
}