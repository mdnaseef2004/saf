import React, { useEffect, useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Download, Search, Filter, Eye, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';
import { apiService } from '../services/apiService';
import type { Application } from '../types/index';

export const AdminDashboard: React.FC = () => {
  const [apps, setApps] = useState<Application[]>([]);
  const [stats, setStats] = useState({ totalApplicants: 0, pendingReview: 0, shortlisted: 0, fundsAllocated: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [applications, dashboardStats] = await Promise.all([
        apiService.getApplications(),
        apiService.getDashboardStats()
      ]);
      setApps(applications);
      setStats(dashboardStats);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) return <div className="flex items-center justify-center h-screen text-primary">Loading Portal...</div>;

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      <main className="ml-64 p-xl">
        <header className="flex justify-between items-end mb-xl">
          <div>
            <h1 className="text-3xl font-bold text-on-surface">Application Overview</h1>
            <p className="text-outline mt-1">Manage and track student scholarship journey across all batches.</p>
          </div>
          <Button className="gap-2">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </header>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-xl">
          <Card hoverable>
            <p className="text-outline text-xs font-bold uppercase tracking-wider">Total Applicants</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-on-surface">{stats.totalApplicants.toLocaleString()}</span>
              <span className="text-primary text-[10px] font-bold">+12%</span>
            </div>
          </Card>
          <Card hoverable>
            <p className="text-outline text-xs font-bold uppercase tracking-wider">Pending Review</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-on-surface">{stats.pendingReview}</span>
              <span className="text-amber-600 text-[10px] font-bold">Action Req.</span>
            </div>
          </Card>
          <Card hoverable>
            <p className="text-outline text-xs font-bold uppercase tracking-wider">Shortlisted</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-on-surface">{stats.shortlisted}</span>
              <span className="text-outline text-[10px] font-bold">Batch 2024</span>
            </div>
          </Card>
          <Card hoverable>
            <p className="text-outline text-xs font-bold uppercase tracking-wider">Funds Allocated</p>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-2xl font-bold text-on-surface">{stats.fundsAllocated}%</span>
              <div className="flex-1 h-1.5 bg-tertiary-fixed rounded-full ml-2 overflow-hidden">
                <div className="h-full bg-primary" style={{ width: `${stats.fundsAllocated}%` }}></div>
              </div>
            </div>
          </Card>
        </section>

        {/* Filters */}
        <section className="bg-white p-lg rounded-xl shadow-low mb-lg">
          <div className="flex flex-col lg:flex-row gap-lg items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
              <input 
                className="w-full pl-12 pr-4 py-3 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-sm transition-all outline-none" 
                placeholder="Search by name, ID, or email..." 
                type="text"
              />
            </div>
            <div className="flex flex-wrap gap-md w-full lg:w-auto">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase ml-1">Status</label>
                <select className="border border-outline-variant rounded-lg px-4 py-2 text-sm focus:ring-primary min-w-[140px] outline-none">
                  <option>All Statuses</option>
                  <option>Pending</option>
                  <option>Shortlisted</option>
                  <option>Rejected</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-outline uppercase ml-1">Batch</label>
                <select className="border border-outline-variant rounded-lg px-4 py-2 text-sm focus:ring-primary min-w-[140px] outline-none">
                  <option>2024 - Fall</option>
                  <option>2024 - Spring</option>
                </select>
              </div>
              <div className="flex items-end">
                <button className="p-3 text-outline hover:text-primary transition-colors">
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Data Table */}
        <section className="bg-white rounded-xl shadow-low overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container border-b border-outline-variant/30">
                <tr>
                  <th className="px-lg py-md text-[10px] font-bold text-on-surface-variant uppercase">Student Name</th>
                  <th className="px-lg py-md text-[10px] font-bold text-on-surface-variant uppercase">Application ID</th>
                  <th className="px-lg py-md text-[10px] font-bold text-on-surface-variant uppercase">Batch</th>
                  <th className="px-lg py-md text-[10px] font-bold text-on-surface-variant uppercase">Score</th>
                  <th className="px-lg py-md text-[10px] font-bold text-on-surface-variant uppercase">Status</th>
                  <th className="px-lg py-md text-[10px] font-bold text-on-surface-variant uppercase text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {apps.map((app) => (
                  <tr key={app.id} className="hover:bg-surface transition-colors group">
                    <td className="px-lg py-md">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center text-primary font-bold text-xs uppercase">
                          {app.personal?.name?.charAt(0) || '?'}
                        </div>
                        <span className="text-sm font-semibold text-on-surface">{app.personal?.name || 'Unknown'}</span>
                      </div>
                    </td>
                    <td className="px-lg py-md text-xs text-outline">{app.id}</td>
                    <td className="px-lg py-md text-xs">{app.batch}</td>
                    <td className="px-lg py-md text-xs">{app.score} / 100</td>
                    <td className="px-lg py-md">
                      <Badge variant={app.status === 'PHASE1_SHORTLISTED' ? 'success' : app.status === 'SUBMITTED' ? 'warning' : 'neutral'}>
                        {app.status.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-lg py-md text-right">
                      <div className="flex justify-end gap-2">
                        {app.status === 'SUBMITTED' ? (
                          <Button size="sm" className="text-[12px]">Shortlist</Button>
                        ) : (
                          <button className="p-2 text-primary hover:bg-primary/5 rounded transition-colors" title="Open Profile">
                            <Eye className="w-4 h-4" />
                          </button>
                        )}
                        <button className="p-2 text-outline hover:bg-surface-container rounded transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="bg-surface-container-low px-lg py-md flex items-center justify-between border-t border-outline-variant/10">
            <span className="text-xs text-outline">Showing {apps.length} of {stats.totalApplicants.toLocaleString()} applicants</span>
            <div className="flex gap-2">
              <button className="p-2 border border-outline-variant rounded hover:bg-white transition-colors disabled:opacity-50" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 bg-primary text-white rounded text-xs font-bold">1</button>
              <button className="w-8 h-8 hover:bg-white border border-transparent hover:border-outline-variant rounded text-xs font-bold transition-colors">2</button>
              <span className="flex items-center px-2 text-xs">...</span>
              <button className="p-2 border border-outline-variant rounded hover:bg-white transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        <footer className="w-full py-12 border-t mt-xl border-outline-variant/20 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-[10px] uppercase tracking-widest text-outline">© 2024 Sheikh Abubakr Foundation (SAF). Empowering Academic Excellence.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'FAQ', 'Support'].map(link => (
              <a key={link} href="#" className="text-[10px] uppercase tracking-widest text-outline hover:text-primary transition-colors">{link}</a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
};
