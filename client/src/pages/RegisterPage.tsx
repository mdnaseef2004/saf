import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Mail, User, Phone, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export const RegisterPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate OTP verification
    setStep(3);
    setTimeout(() => {
      navigate('/apply');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-lg">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[500px]"
      >
        <div className="text-center mb-xl">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl text-white mb-md shadow-high">
            <GraduationCap size={32} />
          </div>
          <h1 className="text-3xl font-bold text-on-surface">Join SAF Portal</h1>
          <p className="text-on-surface-variant mt-sm">Start your scholarship journey today</p>
        </div>

        <div className="bg-white p-xl rounded-2xl shadow-high border border-outline-variant overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <form onSubmit={handleNext} className="space-y-lg">
                  <div className="space-y-sm">
                    <label className="text-sm font-semibold text-on-surface flex items-center gap-2">
                      <User size={16} className="text-primary" /> Full Name
                    </label>
                    <input 
                      type="text" 
                      className="w-full h-12 px-md bg-surface border border-outline-variant rounded-md focus:ring-2 focus:ring-primary outline-none"
                      placeholder="As per academic records"
                      required
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-md">
                    <div className="space-y-sm">
                      <label className="text-sm font-semibold text-on-surface flex items-center gap-2">
                        <Mail size={16} className="text-primary" /> Email
                      </label>
                      <input 
                        type="email" 
                        className="w-full h-12 px-md bg-surface border border-outline-variant rounded-md focus:ring-2 focus:ring-primary outline-none"
                        placeholder="email@example.com"
                        required
                      />
                    </div>
                    <div className="space-y-sm">
                      <label className="text-sm font-semibold text-on-surface flex items-center gap-2">
                        <Phone size={16} className="text-primary" /> Mobile Number
                      </label>
                      <input 
                        type="tel" 
                        className="w-full h-12 px-md bg-surface border border-outline-variant rounded-md focus:ring-2 focus:ring-primary outline-none"
                        placeholder="10-digit number"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-sm">
                    <label className="text-sm font-semibold text-on-surface">Password</label>
                    <input 
                      type="password" 
                      className="w-full h-12 px-md bg-surface border border-outline-variant rounded-md focus:ring-2 focus:ring-primary outline-none"
                      placeholder="Create a strong password"
                      required
                    />
                  </div>
                  
                  <div className="pt-md">
                    <Button variant="primary" className="w-full h-12 text-base font-bold" type="submit">
                      Register & Verify <ArrowRight className="ml-2" size={18} />
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center py-lg"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-lg text-primary">
                  <ShieldCheck size={32} />
                </div>
                <h2 className="text-2xl font-bold mb-sm">Verify your mobile</h2>
                <p className="text-on-surface-variant mb-xl">We've sent a 6-digit OTP to your registered mobile number.</p>
                
                <form onSubmit={handleVerify} className="space-y-lg">
                  <div className="flex justify-center gap-md">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <input 
                        key={i}
                        type="text" 
                        maxLength={1}
                        className="w-12 h-12 text-center text-xl font-bold bg-surface border border-outline-variant rounded-md focus:ring-2 focus:ring-primary outline-none"
                        required
                      />
                    ))}
                  </div>
                  <div className="text-sm text-on-surface-variant">
                    Didn't receive the code? <button type="button" className="text-primary font-bold hover:underline">Resend OTP</button>
                  </div>
                  <Button variant="primary" className="w-full h-12" type="submit">
                    Verify Account
                  </Button>
                </form>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-xl"
              >
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-lg text-white">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-3xl font-bold mb-sm">Success!</h2>
                <p className="text-on-surface-variant">Your profile has been created. Redirecting to Application Form...</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-xl pt-xl border-t border-outline-variant text-center">
            <p className="text-sm text-on-surface-variant">
              Already have an account? {' '}
              <Link to="/login" className="font-bold text-primary hover:underline">
                Login Here
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
