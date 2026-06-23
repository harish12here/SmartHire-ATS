export interface User {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'recruiter' | 'hiring_manager';
  is_active: boolean;
  created_at: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  access_token: string;
  token_type: string;
}

export interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  job_type: 'full_time' | 'part_time' | 'contract' | 'internship';
  status: 'open' | 'closed' | 'draft';
  description: string;
  requirements: string;
  salary_range?: string;
  posted_by: number;
  created_at: string;
  updated_at: string;
}

export interface Candidate {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  resume_url?: string;
  linkedin_url?: string;
  github_url?: string;
  portfolio_url?: string;
  skills: string[];
  experience_years?: number;
  current_company?: string;
  current_position?: string;
  status: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
  job_id: number;
  job?: Job;
  created_at: string;
  updated_at: string;
}

export interface Interview {
  id: number;
  candidate_id: number;
  candidate?: Candidate;
  job_id: number;
  job?: Job;
  interviewer_id: number;
  interviewer?: User;
  scheduled_at: string;
  duration_minutes: number;
  interview_type: 'phone' | 'video' | 'onsite' | 'technical';
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  meeting_link?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Feedback {
  id: number;
  interview_id: number;
  interview?: Interview;
  technical_score: number;
  communication_score: number;
  cultural_fit_score: number;
  overall_rating: number;
  strengths?: string;
  weaknesses?: string;
  recommendation: 'strong_hire' | 'hire' | 'maybe' | 'no_hire';
  comments?: string;
  created_at: string;
}

export interface DashboardStats {
  total_jobs: number;
  active_jobs: number;
  total_candidates: number;
  interviews_today: number;
  pending_feedback: number;
  offers_extended: number;
}

export interface Notification {
  id: string;
  type: 'interview' | 'candidate' | 'feedback' | 'system';
  title: string;
  message: string;
  read: boolean;
  created_at: string;
  link?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  full_name: string;
  role?: 'recruiter' | 'hiring_manager';
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface ApiError {
  detail: string;
}
