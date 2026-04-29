import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AdminDashboard } from './pages/AdminDashboard';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { StudentDashboard } from './pages/StudentDashboard';
import { ApplicationPage } from './pages/ApplicationPage';
import { LandingPage } from './pages/LandingPage';
import { ScholarSparkPage } from './pages/ScholarSpark';
import { DocumentUploadPage } from './pages/DocumentUploadPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/apply" element={<ApplicationPage />} />
        <Route path="/upload" element={<DocumentUploadPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/scholar-spark" element={<ScholarSparkPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
