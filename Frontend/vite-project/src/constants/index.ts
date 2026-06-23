export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const TOKEN_KEY = 'smarthire_token';
export const USER_KEY = 'smarthire_user';

export const JOB_TYPES = [
  { value: 'full_time', label: 'Full Time' },
  { value: 'part_time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'internship', label: 'Internship' },
] as const;

export const JOB_STATUS = [
  { value: 'open', label: 'Open', color: 'green' },
  { value: 'closed', label: 'Closed', color: 'red' },
  { value: 'draft', label: 'Draft', color: 'gray' },
] as const;

export const CANDIDATE_STATUS = [
  { value: 'new', label: 'New', color: 'blue' },
  { value: 'screening', label: 'Screening', color: 'yellow' },
  { value: 'interview', label: 'Interview', color: 'purple' },
  { value: 'offer', label: 'Offer', color: 'green' },
  { value: 'hired', label: 'Hired', color: 'emerald' },
  { value: 'rejected', label: 'Rejected', color: 'red' },
] as const;

export const INTERVIEW_TYPES = [
  { value: 'phone', label: 'Phone Screen' },
  { value: 'video', label: 'Video Call' },
  { value: 'onsite', label: 'On-site' },
  { value: 'technical', label: 'Technical' },
] as const;

export const INTERVIEW_STATUS = [
  { value: 'scheduled', label: 'Scheduled', color: 'blue' },
  { value: 'completed', label: 'Completed', color: 'green' },
  { value: 'cancelled', label: 'Cancelled', color: 'red' },
  { value: 'rescheduled', label: 'Rescheduled', color: 'yellow' },
] as const;

export const RECOMMENDATION_TYPES = [
  { value: 'strong_hire', label: 'Strong Hire', color: 'green' },
  { value: 'hire', label: 'Hire', color: 'emerald' },
  { value: 'maybe', label: 'Maybe', color: 'yellow' },
  { value: 'no_hire', label: 'No Hire', color: 'red' },
] as const;

export const USER_ROLES = [
  { value: 'admin', label: 'Admin' },
  { value: 'recruiter', label: 'Recruiter' },
  { value: 'hiring_manager', label: 'Hiring Manager' },
] as const;

export const DEPARTMENTS = [
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'Customer Success',
  'Operations',
  'Finance',
  'HR',
  'Legal',
] as const;

export const LOCATIONS = [
  'Remote',
  'New York, NY',
  'San Francisco, CA',
  'Los Angeles, CA',
  'Chicago, IL',
  'Austin, TX',
  'Seattle, WA',
  'Boston, MA',
  'Denver, CO',
  'Miami, FL',
] as const;
