const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const apiService = {
  // Auth
  async sendOtp(email: string) {
    const res = await fetch(`${API_URL}/auth/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    if (!res.ok) throw new Error('Failed to send OTP');
    return res.json();
  },

  async verifyOtp(email: string, code: string) {
    const res = await fetch(`${API_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to verify OTP');
    if (data.token) localStorage.setItem('token', data.token);
    return data;
  },

  // Application
  async saveApplication(formData: any) {
    const res = await fetch(`${API_URL}/application`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save application');
    return data;
  },

  async getSummary() {
    const res = await fetch(`${API_URL}/application/summary`, {
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to fetch summary');
    return data;
  },

  // Documents
  async uploadDocument(name: string, file: File) {
    const formData = new FormData();
    formData.append('name', name);
    formData.append('file', file);

    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/upload`, {
      method: 'POST',
      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to upload document');
    return data;
  },

  // Admin
  async getApplications() {
    const res = await fetch(`${API_URL}/admin/applications`, {
      headers: getHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Unauthorized');
    return data;
  },

  async getDashboardStats() {
    return {
      totalApplicants: 1250,
      pendingReview: 45,
      shortlisted: 89,
      fundsAllocated: 65
    };
  }
};
