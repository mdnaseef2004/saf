import React from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, FileUp, ShieldAlert, 
  UserCircle, ExternalLink, LogOut,
  Bell, HelpCircle, GraduationCap, X,
  FileText, CheckCircle2 as CheckIcon
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Badge } from '../components/Badge';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export const StudentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [showSummary, setShowSummary] = useState(false);
  const [appData, setAppData] = useState<any>(null);
  const [uploadedDocs, setUploadedDocs] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const summary = await apiService.getSummary();
        setAppData(summary);
        setUploadedDocs(summary.documents.map((d: any) => d.name));
      } catch (err) {
        const details = localStorage.getItem('applicationDetails');
        if (details) setAppData(JSON.parse(details));
        
        const docs = localStorage.getItem('uploadedDocuments');
        if (docs) setUploadedDocs(JSON.parse(docs));
      }
    };
    
    fetchData();
  }, [showSummary]);

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white border-b border-outline-variant h-16 sticky top-0 z-50">
        <div className="max-w-container mx-auto px-lg h-full flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white">
              <CheckIcon size={20} />
            </div>
            <span className="font-bold text-lg hidden sm:block">SAF Student Portal</span>
          </div>
          <div className="flex items-center gap-md">
            <button className="p-2 text-on-surface-variant hover:bg-surface rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-8 w-px bg-outline-variant" />
            <div className="flex items-center gap-sm">
              <div className="w-8 h-8 rounded-full bg-primary-container text-primary font-bold flex items-center justify-center text-sm">
                AZ
              </div>
              <span className="text-sm font-semibold hidden sm:block">Ahmed Zahir</span>
            </div>
            <Button variant="secondary" className="h-9 px-3 border-none" onClick={() => navigate('/')}>
              <LogOut size={18} />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-container mx-auto px-lg py-xl space-y-xl">
        {/* Status Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-0 overflow-hidden border-primary/20 bg-gradient-to-br from-white to-primary-container/5">
            <div className="p-xl flex flex-col md:flex-row md:items-center justify-between gap-lg">
              <div className="space-y-sm">
                <Badge variant={appData ? 'success' : 'warning'}>
                  {appData ? `Application ID: SAF-2024-${appData.id}` : 'Application Incomplete'}
                </Badge>
                <h1 className="text-3xl font-bold">
                  {appData ? `Good morning, ${appData.personal?.name?.split(' ')[0]}!` : 'Start Your Journey'}
                </h1>
                <p className="text-on-surface-variant">
                  {appData 
                    ? 'Your scholarship application is currently being reviewed by our team.' 
                    : 'Complete your application today to secure your academic future.'}
                </p>
              </div>
              <div className="flex items-center gap-md">
                <div className="text-right hidden sm:block">
                  <div className="text-sm text-on-surface-variant font-medium">Current Status</div>
                  <div className="text-lg font-bold text-primary">
                    {appData?.status?.replace('_', ' ') || 'Not Started'}
                  </div>
                </div>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-low border border-outline-variant">
                  {appData ? (
                    <Clock className="text-primary animate-pulse" size={24} />
                  ) : (
                    <FileUp className="text-amber-500" size={24} />
                  )}
                </div>
              </div>
            </div>
            <div className="bg-primary/5 px-xl py-md border-t border-primary/10 flex items-center justify-between">
              <div className="text-xs font-semibold text-primary flex items-center gap-2">
                {appData ? (
                  <><Clock size={14} /> Estimated review time: 3-5 business days</>
                ) : (
                  <><ShieldAlert size={14} /> Deadline approaching: Phase 1 ends soon</>
                )}
              </div>
              <Link to="/apply" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                {appData ? 'View Full Application' : 'Complete Application Now'} <ExternalLink size={12} />
              </Link>
            </div>
          </Card>
        </motion.div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {/* Module 1: Documents */}
          <Card className="p-lg hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-lg">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                <FileUp size={24} />
              </div>
              <Badge variant={appData ? 'success' : 'neutral'}>{appData ? 'Open' : 'Locked'}</Badge>
            </div>
            <h3 className="text-xl font-bold mb-sm">Document Upload</h3>
            <p className="text-sm text-on-surface-variant mb-lg leading-relaxed">
              {appData 
                ? 'Phase 2: Upload your required documents for verification.' 
                : 'Phase 2 document upload will open once your application is submitted.'}
            </p>
            <Button 
              variant="primary" 
              className="w-full h-10" 
              onClick={() => navigate('/upload')}
              disabled={!appData}
            >
              {appData ? 'Open Section' : 'Section Locked'}
            </Button>
          </Card>

          {/* Module 2: Scholarship Details */}
          <Card className="p-lg">
            <div className="flex items-start justify-between mb-lg">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <GraduationCap size={24} />
              </div>
              <Badge variant="neutral">Locked</Badge>
            </div>
            <h3 className="text-xl font-bold mb-sm">Scholarship Details</h3>
            <p className="text-sm text-on-surface-variant mb-lg leading-relaxed">
              View sanctioned amounts and disbursement status here after selection.
            </p>
            <Button variant="secondary" className="w-full h-10 border-outline-variant" disabled>
              View Details
            </Button>
          </Card>

          {/* Module 3: Ethos */}
          <Card className="p-lg">
            <div className="flex items-start justify-between mb-lg">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                <ShieldAlert size={24} />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-sm">Ethos & Obligations</h3>
            <p className="text-sm text-on-surface-variant mb-lg leading-relaxed">
              Review your responsibilities as a candidate and future SAF scholar.
            </p>
            <div className="space-y-sm mb-lg">
              <div className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
                <CheckIcon size={14} className="text-green-500" /> Academic Integrity
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
                <CheckIcon size={14} className="text-green-500" /> Regular Attendance
              </div>
            </div>
            <Button variant="secondary" className="w-full h-10 border-outline-variant">
              Read More
            </Button>
          </Card>

          {/* Module 4: Profile */}
          <Card className="p-lg">
            <div className="flex items-start justify-between mb-lg">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                <UserCircle size={24} />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-sm">Profile Summary</h3>
            <p className="text-sm text-on-surface-variant mb-lg leading-relaxed">
              Manage your personal information and contact details.
            </p>
            <Button 
              variant="secondary" 
              className="w-full h-10 border-outline-variant"
              onClick={() => setShowSummary(true)}
            >
              View Profile
            </Button>
          </Card>

          {/* Module 5: Help & Support */}
          <Card className="p-lg bg-primary/5 border-primary/10">
            <div className="flex items-start justify-between mb-lg">
              <div className="w-12 h-12 bg-white text-primary rounded-xl flex items-center justify-center shadow-sm">
                <HelpCircle size={24} />
              </div>
            </div>
            <h3 className="text-xl font-bold mb-sm">Need Help?</h3>
            <p className="text-sm text-on-surface-variant mb-lg leading-relaxed">
              Check our FAQ or contact our coordination team for assistance.
            </p>
            <div className="flex gap-2">
              <Button variant="secondary" className="flex-1 h-10 bg-white border-outline-variant">FAQ</Button>
              <Button variant="primary" className="flex-1 h-10">Contact</Button>
            </div>
          </Card>
        </div>
      </main>

      {/* Quick Access Footer (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-outline-variant flex items-center justify-around md:hidden z-50">
        <button className="flex flex-col items-center gap-1 text-primary">
          <Clock size={20} />
          <span className="text-[10px] font-bold">Status</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-on-surface-variant">
          <FileUp size={20} />
          <span className="text-[10px] font-medium">Docs</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-on-surface-variant">
          <UserCircle size={20} />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
      <SummaryModal 
        isOpen={showSummary} 
        onClose={() => setShowSummary(false)} 
        data={appData} 
        docs={uploadedDocs}
      />
    </div>
  );
};

// Profile Summary Modal Component
const SummaryModal = ({ isOpen, onClose, data, docs }: { isOpen: boolean, onClose: () => void, data: any, docs: string[] }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-md">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-2xl max-h-[80vh] rounded-3xl shadow-high overflow-hidden relative flex flex-col"
      >
        <div className="p-lg border-b border-outline-variant flex justify-between items-center bg-surface">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center">
              <UserCircle size={24} />
            </div>
            <div>
              <h2 className="font-bold text-lg">Application Profile Summary</h2>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Review your submitted details</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-surface-container rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-xl space-y-xl">
          {/* Personal Details */}
          <section className="space-y-md">
            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              PERSONAL DETAILS
            </h3>
            <div className="grid grid-cols-2 gap-lg bg-surface p-lg rounded-2xl border border-outline-variant">
              <DetailItem label="Full Name" value={data?.personal?.name || 'Not Provided'} />
              <DetailItem label="Gender" value={data?.personal?.gender} />
              <DetailItem label="Age" value={data?.personal?.age} />
              <DetailItem label="Aadhaar" value={data?.personal?.aadhaarNumber || 'Not Provided'} />
              <DetailItem label="House Name" value={data?.personal?.houseName} />
            </div>
          </section>

          {/* Academic Details */}
          <section className="space-y-md">
            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              ACADEMIC PERFORMANCE
            </h3>
            <div className="grid grid-cols-3 gap-lg bg-surface p-lg rounded-2xl border border-outline-variant text-center">
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase">Class 10</p>
                <p className="text-lg font-bold text-primary">{data?.performance?.class10}%</p>
              </div>
              <div className="border-x border-outline-variant">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase">Class 12</p>
                <p className="text-lg font-bold text-primary">{data?.performance?.class12}%</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase">Graduation</p>
                <p className="text-lg font-bold text-primary">{data?.performance?.graduation || 'N/A'}</p>
              </div>
            </div>
          </section>

          {/* Uploaded Documents */}
          <section className="space-y-md">
            <h3 className="text-sm font-bold text-primary flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              UPLOADED DOCUMENTS
            </h3>
            {docs.length > 0 ? (
              <div className="grid gap-sm">
                {docs.map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between p-md bg-green-50 border border-green-100 rounded-xl">
                    <div className="flex items-center gap-3">
                      <FileText size={18} className="text-green-600" />
                      <span className="text-sm font-semibold text-green-900">{doc}</span>
                    </div>
                    <CheckIcon size={16} className="text-green-600" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-xl border-2 border-dashed border-outline-variant rounded-2xl text-center">
                <p className="text-sm text-on-surface-variant font-medium">No documents uploaded yet.</p>
              </div>
            )}
          </section>
        </div>

        <div className="p-lg bg-surface border-t border-outline-variant">
          <Button variant="primary" className="w-full" onClick={onClose}>Close Summary</Button>
        </div>
      </motion.div>
    </div>
  );
};

const DetailItem = ({ label, value }: { label: string, value: string | number }) => (
  <div>
    <p className="text-[10px] font-bold text-on-surface-variant uppercase mb-0.5">{label}</p>
    <p className="text-sm font-bold text-on-surface">{value || '---'}</p>
  </div>
);
