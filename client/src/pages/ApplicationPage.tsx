import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, BookOpen, GraduationCap, Users, 
  Wallet, FileText, ChevronRight, ChevronLeft, 
  CheckCircle2, AlertCircle, Info
} from 'lucide-react';
import { Button } from '../components/Button';
import { apiService } from '../services/apiService';
import { useNavigate } from 'react-router-dom';

const steps = [
  { id: 'personal', title: 'Personal', icon: <User size={20} /> },
  { id: 'education', title: 'Education', icon: <BookOpen size={20} /> },
  { id: 'performance', title: 'Performance', icon: <GraduationCap size={20} /> },
  { id: 'family', title: 'Family', icon: <Users size={20} /> },
  { id: 'income', title: 'Income', icon: <Wallet size={20} /> },
  { id: 'essay', title: 'Essay', icon: <FileText size={20} /> },
];

export const ApplicationPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<any>({
    personal: { gender: 'Male', state: 'Kerala', aadhaarNumber: '' },
    education: { yearOfStudy: '1st' },
    performance: { class10: '', class12: '', graduation: '', extraCurricular: '' },
    family: { siblings: [] },
    income: { annualIncome: '', sources: [], residenceType: 'Owned' },
    essay: ''
  });
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Load existing data from backend
  useEffect(() => {
    const loadData = async () => {
      try {
        const summary = await apiService.getSummary();
        if (summary) {
          setFormData(prev => ({
            ...prev,
            ...summary,
            // Ensure nested objects are merged correctly if needed
            personal: { ...prev.personal, ...summary.personal },
            performance: { ...prev.performance, ...summary.performance }
          }));
        }
      } catch (err) {
        console.log("No existing application found or backend error");
      }
    };
    loadData();
  }, []);

  // Scoring Logic based on PDF Page 7
  useEffect(() => {
    let total = 0;
    
    // Class 10 (20 pts)
    const c10 = parseFloat(formData.performance.class10);
    if (c10 >= 80) total += 20;
    else if (c10 >= 65) total += 15;
    else if (c10 >= 50) total += 10;
    else if (c10 < 50 && c10 > 0) total += 5;

    // Class 12 (20 pts)
    const c12 = parseFloat(formData.performance.class12);
    if (c12 >= 80) total += 20;
    else if (c12 >= 65) total += 15;
    else if (c12 >= 50) total += 10;
    else if (c12 < 50 && c12 > 0) total += 5;

    // Income (30 pts)
    const income = parseFloat(formData.income.annualIncome);
    if (income > 0) {
      if (income <= 100000) total += 30;
      else if (income <= 150000) total += 25;
      else if (income <= 300000) total += 15;
      else total += 5;
    }

    // Graduation (15 pts optional)
    const grad = parseFloat(formData.performance.graduation);
    if (grad > 0) {
      if (grad >= 80) total += 15;
      else if (grad >= 65) total += 12;
      else if (grad >= 50) total += 8;
      else total += 4;
    }

    // Extra-curricular (10 pts bonus)
    if (formData.performance.extraCurricular.trim().length > 10) {
      total += 10;
    }

    setScore(total);
  }, [formData]);

  const getIndicatorColor = () => {
    if (score >= 76) return 'bg-green-500';
    if (score >= 56) return 'bg-yellow-400';
    if (score >= 31) return 'bg-orange-400';
    return 'bg-red-500';
  };

  const getIndicatorLabel = () => {
    if (score >= 76) return 'High Chances';
    if (score >= 56) return 'Good Chances';
    if (score >= 31) return 'Fair Chances';
    return 'Weak Chances';
  };

  const getIndicatorSublabel = () => {
    if (score >= 76) return "Excellent profile. Submit a strong essay to maximise your chances.";
    if (score >= 56) return "Your profile looks promising. Ensure your essay is detailed and complete.";
    if (score >= 31) return "You have a moderate chance. Adding extra curricular details may improve your score.";
    return "Your current profile has a low chance of selection. Consider strengthening your essay.";
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiService.saveApplication(formData);
      localStorage.setItem('applicationDetails', JSON.stringify(formData));
      navigate('/student');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white border-b border-outline-variant sticky top-0 z-40">
        <div className="max-w-container mx-auto px-lg h-16 flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <GraduationCap className="text-primary" size={24} />
            <span className="font-bold text-lg">Scholarship Application</span>
          </div>
          <div className="text-sm font-medium text-on-surface-variant">
            Step {currentStep + 1} of {steps.length}
          </div>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-1 bg-surface-container">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </header>

      <main className="max-w-container mx-auto px-lg py-xl pb-32">
        <div className="grid lg:grid-cols-[280px_1fr] gap-xl">
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block space-y-md">
            {steps.map((s, idx) => (
              <div 
                key={s.id}
                className={`flex items-center gap-md p-md rounded-lg transition-all ${
                  idx === currentStep 
                    ? 'bg-primary-container/10 text-primary border border-primary/20' 
                    : idx < currentStep 
                    ? 'text-green-600' 
                    : 'text-on-surface-variant'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  idx === currentStep ? 'border-primary bg-primary text-white' : 'border-outline-variant'
                }`}>
                  {idx < currentStep ? <CheckCircle2 size={20} /> : s.icon}
                </div>
                <span className="font-bold">{s.title}</span>
              </div>
            ))}

            {/* Eligibility Indicator (PDF Page 7) */}
            {(currentStep >= 2 || formData.performance.class10) && (
              <div className="mt-xl p-lg bg-white rounded-xl border border-outline-variant shadow-low">
                <div className="flex items-center justify-between mb-sm">
                  <span className="text-sm font-bold">Eligibility Signal</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white ${getIndicatorColor()}`}>
                    {getIndicatorLabel().toUpperCase()}
                  </span>
                </div>
                <div className="h-2 bg-surface-container rounded-full overflow-hidden mb-md">
                  <motion.div 
                    className={`h-full ${getIndicatorColor()}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                  />
                </div>
                <p className="text-[11px] leading-relaxed text-on-surface-variant font-medium">
                  {getIndicatorSublabel()}
                </p>
                <div className="mt-md pt-md border-t border-outline-variant flex items-start gap-2">
                  <AlertCircle size={14} className="text-on-surface-variant shrink-0 mt-0.5" />
                  <p className="text-[9px] text-on-surface-variant italic">
                    This is an indicative score and does not guarantee selection.
                  </p>
                </div>
              </div>
            )}
          </aside>

          {/* Form Content */}
          <div className="bg-white rounded-2xl border border-outline-variant shadow-high p-xl lg:p-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-xl"
              >
                {currentStep === 0 && <PersonalInfoSection data={formData.personal} onChange={(val) => setFormData({...formData, personal: val})} />}
                {currentStep === 1 && <EducationSection data={formData.education} onChange={(val) => setFormData({...formData, education: val})} />}
                {currentStep === 2 && <PerformanceSection data={formData.performance} onChange={(val) => setFormData({...formData, performance: val})} />}
                {currentStep === 3 && <FamilySection data={formData.family} onChange={(val) => setFormData({...formData, family: val})} />}
                {currentStep === 4 && <IncomeSection data={formData.income} onChange={(val) => setFormData({...formData, income: val})} />}
                {currentStep === 5 && <EssaySection data={formData.essay} score={score} onChange={(val) => setFormData({...formData, essay: val})} />}
              </motion.div>
            </AnimatePresence>

            <div className="mt-32 pt-xl border-t border-outline-variant flex justify-between">
              <Button 
                variant="secondary" 
                onClick={handleBack} 
                className={currentStep === 0 ? 'invisible' : ''}
              >
                <ChevronLeft className="mr-2" size={18} /> Back
              </Button>
              {currentStep === steps.length - 1 ? (
                <Button variant="primary" onClick={handleSubmit}>
                  Submit Application <CheckCircle2 className="ml-2" size={18} />
                </Button>
              ) : (
                <Button variant="primary" onClick={handleNext}>
                  Next Section <ChevronRight className="ml-2" size={18} />
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Section Components
const PersonalInfoSection = ({ data, onChange }: any) => (
  <div className="space-y-lg">
    <h2 className="text-2xl font-bold">Personal & Contact Information</h2>
    <div className="grid sm:grid-cols-2 gap-lg">
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Full Legal Name</label>
        <input type="text" className="input-field" defaultValue={data.name} onChange={e => onChange({...data, name: e.target.value})} placeholder="As per records" required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Gender</label>
        <select className="input-field" defaultValue={data.gender} onChange={e => onChange({...data, gender: e.target.value})} required>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Age</label>
        <input type="number" className="input-field" defaultValue={data.age} onChange={e => onChange({...data, age: e.target.value})} required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">House Name</label>
        <input type="text" className="input-field" defaultValue={data.houseName} onChange={e => onChange({...data, houseName: e.target.value})} required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Aadhaar Card Number</label>
        <input type="text" className="input-field" defaultValue={data.aadhaarNumber} onChange={e => onChange({...data, aadhaarNumber: e.target.value})} placeholder="12-digit number" required />
      </div>
    </div>
  </div>
);

const EducationSection = ({ data, onChange }: any) => (
  <div className="space-y-lg">
    <h2 className="text-2xl font-bold">Educational Background — Current</h2>
    <div className="grid sm:grid-cols-2 gap-lg">
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Current Course</label>
        <input type="text" className="input-field" placeholder="e.g. B.Tech, MBBS" defaultValue={data.currentCourse} onChange={e => onChange({...data, currentCourse: e.target.value})} required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Institution Name</label>
        <input type="text" className="input-field" placeholder="Full official name" defaultValue={data.institutionName} onChange={e => onChange({...data, institutionName: e.target.value})} required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Enrollment Number</label>
        <input type="text" className="input-field" defaultValue={data.enrollmentNumber} onChange={e => onChange({...data, enrollmentNumber: e.target.value})} required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Year of Study</label>
        <select className="input-field" defaultValue={data.yearOfStudy} onChange={e => onChange({...data, yearOfStudy: e.target.value})} required>
          <option>1st</option>
          <option>2nd</option>
          <option>3rd</option>
          <option>4th</option>
          <option>5th</option>
        </select>
      </div>
    </div>
  </div>
);

const PerformanceSection = ({ data, onChange }: any) => (
  <div className="space-y-lg">
    <h2 className="text-2xl font-bold">Past Academic Performance</h2>
    <div className="p-md bg-tertiary-container/10 border border-primary/10 rounded-lg flex gap-3">
      <Info size={20} className="text-primary shrink-0 mt-0.5" />
      <p className="text-sm text-on-surface-variant">
        Please enter your percentage (e.g. 85) for scoring. This field directly impacts your eligibility signal.
      </p>
    </div>
    <div className="grid sm:grid-cols-2 gap-lg">
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Class 10 — Percentage</label>
        <input type="text" className="input-field" value={data.class10} onChange={e => onChange({...data, class10: e.target.value})} placeholder="e.g. 92" required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Class 12 — Percentage</label>
        <input type="text" className="input-field" value={data.class12} onChange={e => onChange({...data, class12: e.target.value})} placeholder="e.g. 88" required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Graduation — Percentage</label>
        <input type="text" className="input-field" value={data.graduation} onChange={e => onChange({...data, graduation: e.target.value})} required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Extra-Curricular Achievements</label>
        <textarea className="input-field h-24 py-md" value={data.extraCurricular} onChange={e => onChange({...data, extraCurricular: e.target.value})} placeholder="Describe your achievements..." required />
      </div>
    </div>
  </div>
);

const FamilySection = ({ data, onChange }: any) => (
  <div className="space-y-lg">
    <h2 className="text-2xl font-bold">Family Details</h2>
    <div className="space-y-xl">
      <div className="p-lg border border-outline-variant rounded-xl space-y-md">
        <h3 className="font-bold text-primary">Father's Details</h3>
        <div className="grid sm:grid-cols-2 gap-md">
          <input type="text" className="input-field" placeholder="Name" required />
          <input type="text" className="input-field" placeholder="Occupation" required />
        </div>
      </div>
      <div className="p-lg border border-outline-variant rounded-xl space-y-md">
        <h3 className="font-bold text-primary">Mother's Details</h3>
        <div className="grid sm:grid-cols-2 gap-md">
          <input type="text" className="input-field" placeholder="Name" required />
          <input type="text" className="input-field" placeholder="Occupation" required />
        </div>
      </div>
    </div>
  </div>
);

const IncomeSection = ({ data, onChange }: any) => (
  <div className="space-y-lg">
    <h2 className="text-2xl font-bold">Income & Residence Details</h2>
    <div className="grid sm:grid-cols-2 gap-lg">
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Gross Annual Family Income (INR)</label>
        <input type="number" className="input-field" value={data.annualIncome} onChange={e => onChange({...data, annualIncome: e.target.value})} placeholder="e.g. 150000" required />
      </div>
      <div className="space-y-sm">
        <label className="text-sm font-semibold">Type of Residence</label>
        <select className="input-field" value={data.residenceType} onChange={e => onChange({...data, residenceType: e.target.value})} required>
          <option>Owned</option>
          <option>Rented</option>
          <option>Government Housing</option>
          <option>Other</option>
        </select>
      </div>
    </div>
  </div>
);

const EssaySection = ({ data, score, onChange }: any) => (
  <div className="space-y-lg">
    <h2 className="text-2xl font-bold">Eligibility Essay</h2>
    <p className="text-sm text-on-surface-variant leading-relaxed">
      Write a personal statement addressing your academic achievements, extracurricular contributions, and financial need. (Max 500 words)
    </p>
    <div className="space-y-sm">
      <textarea 
        className="w-full h-64 p-lg bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary outline-none py-md" 
        value={data}
        onChange={e => onChange(e.target.value)}
        placeholder="Type your essay here..."
        required
      />
      <div className="flex justify-between items-center text-xs font-medium">
        <span className={data.split(/\s+/).filter(Boolean).length > 500 ? 'text-red-500' : 'text-on-surface-variant'}>
          {data.split(/\s+/).filter(Boolean).length} / 500 words
        </span>
        {data.split(/\s+/).filter(Boolean).length > 500 && (
          <span className="text-red-500 flex items-center gap-1">
            <AlertCircle size={12} /> Word limit exceeded
          </span>
        )}
      </div>
    </div>
  </div>
);
