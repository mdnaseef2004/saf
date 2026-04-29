import type { Application, User } from '../types/index';

export const mockUser: User = {
  id: 'admin-1',
  name: 'Sheikh Admin',
  email: 'admin@safoundation.in',
  role: 'SUPER_ADMIN',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwy_JHgazQk70cWtmV8DQIPR5uBIwW5BXWJ_J7Hs1voEHD3OMYVTb8DxFnBABePccOjIxQ80jPSC5b5SfAaqlMPhAAIVETiDn0mxUbG_belXASp8DZnRzGZrN0Mm1xtARv3SvPq9aV-pAa8jPP4xdpKPn5z81_3SV7GyUumazc7prNeWUX7bkUXQ-AnxUYBamXiOJWTots5xC9owO9s_RWPCWuhPixEz4syXZsF7l9YxTFZua0LmLAlPOF3uZhMIoGOb9f_bIBfTPb'
};

export const mockApplications: Application[] = [
  {
    id: 'SAF-2024-001',
    studentId: 'stud-1',
    batch: '2024-Fall',
    status: 'PHASE1_SHORTLISTED',
    submittedAt: '2024-03-15T10:00:00Z',
    score: 92,
    personalInfo: {
      name: 'Ahmed Ibrahim',
      gender: 'Male',
      age: 21,
      houseName: 'Green Villa',
      place: 'Kozhikode',
      post: 'Feroke',
      pinCode: '673631',
      district: 'Kozhikode',
      state: 'Kerala',
      contact1: '9876543210'
    },
    education: {
      currentCourse: 'B.Tech CS',
      institutionName: 'NIT Calicut',
      enrollmentNumber: 'B200123CS',
      yearOfStudy: '3rd'
    },
    pastPerformance: {
      class10: '95%',
      class12: '92%',
    },
    family: {
      father: { name: 'Ibrahim P', relation: 'Father', occupation: 'Farmer', education: 'SSLC', nriStatus: false },
      mother: { name: 'Suhara', relation: 'Mother', occupation: 'Homemaker', education: 'Degree', nriStatus: false },
      siblings: []
    },
    income: {
      annualIncome: 120000,
      sources: ['Agriculture'],
      residenceType: 'Owned'
    },
    essay: 'I want to be a software engineer to solve community problems...',
    documents: [],
  },
  {
    id: 'SAF-2024-042',
    studentId: 'stud-2',
    batch: '2024-Fall',
    status: 'SUBMITTED',
    submittedAt: '2024-03-16T14:30:00Z',
    score: 88,
    personalInfo: {
      name: 'Fatima Zahra',
      gender: 'Female',
      age: 20,
      houseName: 'Rose Garden',
      place: 'Malappuram',
      post: 'Manjeri',
      pinCode: '676121',
      district: 'Malappuram',
      state: 'Kerala',
      contact1: '9988776655'
    },
    education: {
      currentCourse: 'MBBS',
      institutionName: 'GMC Kozhikode',
      enrollmentNumber: 'M210045',
      yearOfStudy: '2nd'
    },
    pastPerformance: {
      class10: '98%',
      class12: '96%',
    },
    family: {
      father: { name: 'Abdullah K', relation: 'Father', occupation: 'Late', education: 'BA', nriStatus: false },
      mother: { name: 'Aisha', relation: 'Mother', occupation: 'Tailor', education: 'Plus Two', nriStatus: false },
      siblings: [{ name: 'Zayan', relation: 'Brother', occupation: 'Student', education: 'Class 8', nriStatus: false }]
    },
    income: {
      annualIncome: 85000,
      sources: ['Tailoring'],
      residenceType: 'Rented'
    },
    essay: 'Being a doctor was my dream since childhood...',
    documents: [],
  }
];
