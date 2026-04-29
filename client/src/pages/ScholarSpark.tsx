import React from 'react';
import { 
  Zap, Users, Calendar, BarChart3, 
  MessageSquare, UserCheck, ChevronRight,
  TrendingUp, Award, Clock
} from 'lucide-react';
import { Sidebar } from '../components/Sidebar';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

export const ScholarSparkPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface">
      <Sidebar />
      
      <main className="ml-64 p-xl">
        <header className="flex justify-between items-end mb-xl">
          <div className="space-y-2">
            <Badge variant="neutral" className="bg-primary/10 text-primary border-primary/20">
              <Zap size={12} className="mr-1 fill-primary" /> Part B: Scholar Spark Programme
            </Badge>
            <h1 className="text-4xl font-bold text-on-surface tracking-tight">Programme Management</h1>
            <p className="text-on-surface-variant max-w-xl">
              A closed, credential-based system for Class 8 through Class 12 students.
              Monitoring 250+ students and their assigned mentors.
            </p>
          </div>
          <div className="flex gap-md">
            <Button variant="secondary" className="gap-2">
              <Calendar className="w-4 h-4" /> Schedule Session
            </Button>
            <Button variant="primary" className="gap-2">
              Assign Mentors
            </Button>
          </div>
        </header>

        {/* Quick Stats */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xl">
          <Card className="p-xl bg-primary text-white border-none shadow-high relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest">Active Cohort</p>
              <h2 className="text-4xl font-bold mt-2">248 Students</h2>
              <div className="flex items-center gap-2 mt-4 text-xs font-medium bg-white/10 w-fit px-3 py-1 rounded-full">
                <TrendingUp size={14} /> 94% Participation Rate
              </div>
            </div>
            <Zap className="absolute -right-8 -bottom-8 text-white/10 w-48 h-48 rotate-12" />
          </Card>

          <Card className="p-xl border-outline-variant/30">
            <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Assigned Mentors</p>
            <h2 className="text-4xl font-bold mt-2">32 Mentors</h2>
            <div className="flex -space-x-3 mt-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-surface-container flex items-center justify-center text-[10px] font-bold">
                  M{i}
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-4 border-white bg-primary-container text-primary flex items-center justify-center text-[10px] font-bold">
                +27
              </div>
            </div>
          </Card>

          <Card className="p-xl border-outline-variant/30">
            <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Sessions Conducted</p>
            <h2 className="text-4xl font-bold mt-2">1,240</h2>
            <div className="flex items-center gap-2 mt-4 text-xs font-bold text-green-600">
              <Clock size={14} /> 12 Sessions this week
            </div>
          </Card>
        </section>

        {/* Main Content Area */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-xl">
          {/* Recent Activity Table */}
          <section className="space-y-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Recent Student Performance</h3>
              <Button variant="secondary" className="h-8 text-xs">View All Report</Button>
            </div>
            <Card className="p-0 border-outline-variant/30 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low">
                  <tr>
                    <th className="px-lg py-md text-[10px] font-bold uppercase tracking-widest">Student</th>
                    <th className="px-lg py-md text-[10px] font-bold uppercase tracking-widest">Class</th>
                    <th className="px-lg py-md text-[10px] font-bold uppercase tracking-widest">Mentor</th>
                    <th className="px-lg py-md text-[10px] font-bold uppercase tracking-widest">Rating</th>
                    <th className="px-lg py-md text-[10px] font-bold uppercase tracking-widest text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  <StudentRow name="Zayan K" classNum="8" mentor="Mr. Shareef" rating={4.8} status="Active" />
                  <StudentRow name="Nishma P" classNum="10" mentor="Mrs. Suhara" rating={4.5} status="Active" />
                  <StudentRow name="Ishan Ibrahim" classNum="9" mentor="Mr. Razak" rating={3.9} status="Warning" />
                  <StudentRow name="Hiba Fatima" classNum="12" mentor="Mrs. Jameela" rating={4.9} status="Active" />
                </tbody>
              </table>
            </Card>
          </section>

          {/* Side Panels */}
          <aside className="space-y-lg">
            <h3 className="text-xl font-bold">Quick Actions</h3>
            <div className="space-y-md">
              <ActionItem icon={<Users size={18} />} title="Bulk Create IDs" description="Export CSV/PDF credentials" />
              <ActionItem icon={<BarChart3 size={18} />} title="Performance Metrics" description="View cohort analytics" />
              <ActionItem icon={<MessageSquare size={18} />} title="Mentor Communications" description="Broadcast announcements" />
              <ActionItem icon={<UserCheck size={18} />} title="Task Approval" description="Review 24 pending tasks" />
            </div>

            <div className="p-lg bg-tertiary-container/10 border border-primary/10 rounded-2xl">
              <div className="flex items-center gap-2 text-primary font-bold mb-md">
                <Award size={18} /> Top Mentors
              </div>
              <div className="space-y-md">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Mr. Shareef</span>
                  <Badge variant="success">9.8/10</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Mrs. Suhara</span>
                  <Badge variant="success">9.6/10</Badge>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

const StudentRow = ({ name, classNum, mentor, rating, status }: any) => (
  <tr className="hover:bg-surface-container-lowest transition-colors cursor-pointer group">
    <td className="px-lg py-md">
      <div className="font-bold text-sm">{name}</div>
    </td>
    <td className="px-lg py-md">
      <div className="text-xs text-on-surface-variant font-medium">Class {classNum}</div>
    </td>
    <td className="px-lg py-md">
      <div className="text-xs font-semibold">{mentor}</div>
    </td>
    <td className="px-lg py-md">
      <div className="flex items-center gap-1">
        <div className="w-16 h-1.5 bg-surface-container rounded-full overflow-hidden">
          <div className="h-full bg-primary" style={{ width: `${(rating/5)*100}%` }} />
        </div>
        <span className="text-[10px] font-bold text-primary">{rating}</span>
      </div>
    </td>
    <td className="px-lg py-md text-right">
      <Badge variant={status === 'Active' ? 'success' : 'warning'}>{status}</Badge>
    </td>
  </tr>
);

const ActionItem = ({ icon, title, description }: any) => (
  <button className="w-full flex items-center gap-md p-md bg-white border border-outline-variant rounded-xl text-left hover:border-primary transition-all group shadow-sm">
    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary transition-colors">
      {icon}
    </div>
    <div className="flex-1">
      <div className="text-sm font-bold">{title}</div>
      <div className="text-[10px] text-on-surface-variant font-medium">{description}</div>
    </div>
    <ChevronRight size={14} className="text-outline group-hover:text-primary transition-colors" />
  </button>
);
