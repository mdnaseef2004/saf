export type UserRole = 'STUDENT' | 'ADMIN_REVIEWER' | 'ADMIN_COORDINATOR' | 'SUPER_ADMIN' | 'MENTOR';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export type ApplicationStatus = 
  | 'SUBMITTED' 
  | 'PHASE1_SHORTLISTED' 
  | 'PHASE1_REJECTED' 
  | 'DOCUMENTS_SUBMITTED' 
  | 'DOCUMENTS_ACTION_REQUIRED' 
  | 'DOCUMENTS_APPROVED' 
  | 'INTERVIEW_INVITED' 
  | 'SCHOLARSHIP_AWARDED' 
  | 'NOT_SELECTED' 
  | 'SCHOLARSHIP_REVOKED';

export interface Application {
  id: string;
  studentId: string;
  batch: string;
  status: ApplicationStatus;
  submittedAt: string;
  score: number; // 0-100
  personalInfo: PersonalInfo;
  education: EducationInfo;
  pastPerformance: AcademicPerformance;
  family: FamilyInfo;
  income: IncomeInfo;
  essay: string;
  documents: DocumentRecord[];
  interviewOutcome?: InterviewOutcome;
  scholarshipDetails?: ScholarshipDetails;
}

export interface PersonalInfo {
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  houseName: string;
  place: string;
  post: string;
  pinCode: string;
  district: string;
  state: string;
  contact1: string;
  contact2?: string;
}

export interface EducationInfo {
  currentCourse: string;
  institutionName: string;
  enrollmentNumber: string;
  yearOfStudy: '1st' | '2nd' | '3rd' | '4th' | '5th';
}

export interface AcademicPerformance {
  class10: string;
  class12: string;
  graduation?: string;
  masters?: string;
  extraCurricular?: string;
}

export interface FamilyMember {
  name: string;
  relation: string;
  occupation: string;
  education: string;
  nriStatus: boolean;
}

export interface FamilyInfo {
  father: FamilyMember;
  mother: FamilyMember;
  siblings: FamilyMember[];
}

export interface IncomeInfo {
  annualIncome: number;
  sources: string[];
  residenceType: 'Owned' | 'Rented' | 'Government' | 'Other';
}

export interface DocumentRecord {
  id: string;
  type: string;
  url: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  comment?: string;
}

export interface InterviewOutcome {
  date: string;
  time: string;
  venue: string;
  status: 'SELECTED' | 'NOT_SELECTED';
  sanctionedAmount?: number;
  academicYear?: string;
  notes?: string;
}

export interface ScholarshipDetails {
  amount: number;
  academicYear: string;
  disbursementStatus: 'PENDING' | 'PROCESSED' | 'ON_HOLD';
}

// Scholar Spark (Part B)
export interface Mentor {
  id: string;
  name: string;
  email: string;
  assignedStudents: string[]; // Student IDs
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'PENDING' | 'COMPLETED';
}

export interface AttendanceRecord {
  date: string;
  sessionName: string;
  status: 'PRESENT' | 'ABSENT' | 'EXCUSED';
}

export interface PerformanceRating {
  date: string;
  category: string;
  score: number; // 1-5
  comment?: string;
}
