import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, BookOpen, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-container mx-auto px-lg h-16 flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-primary">SAF</span>
              <span className="ml-2 text-sm text-on-surface-variant font-medium hidden sm:inline">Sheikh Abubakr Foundation</span>
            </div>
          </div>
          <div className="flex items-center gap-md">
            <Link to="/login" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">
              Login
            </Link>
            <Link to="/register">
              <Button variant="primary">Apply Now</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-lg">
        <div className="max-w-container mx-auto">
          <div className="grid lg:grid-cols-2 gap-xl items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl font-bold leading-tight mb-md text-on-surface">
                Empowering <span className="text-primary">Academic Excellence</span> for a Brighter Future
              </h1>
              <p className="text-lg text-on-surface-variant mb-lg max-w-lg leading-relaxed">
                The Sheikh Abubakr Foundation Higher Education Scholarship provides institutional support to students with exceptional academic potential and financial need.
              </p>
              <div className="flex flex-wrap gap-md">
                <Link to="/register">
                  <Button variant="primary" className="h-12 px-8 text-base">
                    Start Your Application <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="secondary" className="h-12 px-8 text-base">
                    Check Status
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-high">
                <img 
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1200" 
                  alt="Students Studying" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              {/* Stats Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-white p-lg rounded-xl shadow-high border border-outline-variant max-w-[200px]"
              >
                <div className="flex items-center gap-sm mb-xs">
                  <div className="w-8 h-8 bg-tertiary-container rounded-full flex items-center justify-center text-primary">
                    <Award size={16} />
                  </div>
                  <span className="text-2xl font-bold">2500+</span>
                </div>
                <p className="text-sm text-on-surface-variant font-medium">Scholarships Awarded</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white border-y border-outline-variant">
        <div className="max-w-container mx-auto px-lg">
          <div className="text-center mb-xl">
            <h2 className="text-3xl font-bold mb-md">Why Choose SAF Scholarship?</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              Our digital application system ensures a transparent, fast, and secure process for all students.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-lg">
            <FeatureCard 
              icon={<BookOpen className="text-primary" />}
              title="Academic Support"
              description="Comprehensive funding for Higher Education across various disciplines."
            />
            <FeatureCard 
              icon={<Users className="text-primary" />}
              title="Mentor System"
              description="Specialized guidance for Scholar Spark program participants."
            />
            <FeatureCard 
              icon={<GraduationCap className="text-primary" />}
              title="Career Pathing"
              description="Connecting academic potential with institutional career support."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="p-lg bg-surface rounded-xl border border-outline-variant card-hover">
    <div className="w-12 h-12 bg-white rounded-lg shadow-low flex items-center justify-center mb-md">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-sm">{title}</h3>
    <p className="text-on-surface-variant leading-relaxed">{description}</p>
  </div>
);
