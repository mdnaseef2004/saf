import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Mail, ArrowRight, ShieldCheck, KeyRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { apiService } from '../services/apiService';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await apiService.sendOtp(email);
      setIsOtpSent(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { user } = await apiService.verifyOtp(email, otp);
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/student');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-lg">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[440px]"
      >
        <div className="text-center mb-xl">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl text-white mb-md shadow-high">
            <GraduationCap size={32} />
          </div>
          <h1 className="text-3xl font-bold text-on-surface">SAF Portal</h1>
          <p className="text-on-surface-variant mt-sm">OTP-Protected Secure Login</p>
        </div>

        <div className="bg-white p-xl rounded-2xl shadow-high border border-outline-variant">
          {error && (
            <div className="mb-lg p-md bg-red-50 border border-red-100 text-red-600 text-sm font-semibold rounded-xl">
              {error}
            </div>
          )}

          <AnimatePresence mode="wait">
            {!isOtpSent ? (
              <motion.form 
                key="email"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={handleSendOtp} 
                className="space-y-lg"
              >
                <div className="space-y-sm">
                  <label className="text-sm font-semibold text-on-surface flex items-center gap-2">
                    <Mail size={16} className="text-primary" /> Email Address
                  </label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-12 px-md bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                    placeholder="name@example.com"
                    required
                  />
                </div>
                
                <div className="pt-md">
                  <Button variant="primary" className="w-full h-12 text-base font-bold" type="submit" disabled={loading}>
                    {loading ? 'Sending...' : 'Send OTP'} <ArrowRight className="ml-2" size={18} />
                  </Button>
                </div>
              </motion.form>
            ) : (
              <motion.form 
                key="otp"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onSubmit={handleVerifyOtp} 
                className="space-y-lg"
              >
                <div className="space-y-sm">
                  <label className="text-sm font-semibold text-on-surface flex items-center gap-2">
                    <KeyRound size={16} className="text-primary" /> Enter 6-Digit OTP
                  </label>
                  <input 
                    type="text" 
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full h-12 px-md bg-surface border border-outline-variant rounded-xl text-center text-2xl font-bold tracking-[1em] focus:ring-2 focus:ring-primary outline-none transition-all"
                    maxLength={6}
                    required
                  />
                  <p className="text-xs text-on-surface-variant text-center mt-2">
                    Code sent to <b>{email}</b>. <button onClick={() => setIsOtpSent(false)} className="text-primary font-bold hover:underline">Change</button>
                  </p>
                </div>
                
                <div className="pt-md">
                  <Button variant="primary" className="w-full h-12 text-base font-bold" type="submit" disabled={loading}>
                    {loading ? 'Verifying...' : 'Verify & Login'} <ShieldCheck className="ml-2" size={18} />
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="mt-xl pt-xl border-t border-outline-variant text-center">
            <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed">
              By logging in, you agree to the SAF Coordination Team's terms of service and security policies.
            </p>
          </div>
        </div>

        <div className="mt-xl flex items-center justify-center gap-md text-xs text-on-surface-variant font-medium">
          <span className="flex items-center gap-1"><ShieldCheck size={14} /> Secure Encryption</span>
          <span className="w-1 h-1 bg-outline rounded-full" />
          <span>OTP Verification</span>
        </div>
      </motion.div>
    </div>
  );
};
