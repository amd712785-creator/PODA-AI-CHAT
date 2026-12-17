import React from 'react';
import { ShieldAlert, Users, Flag, Ban, CheckCircle, Trash2, Sparkles } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';

interface AdminDashboardProps {
  darkMode: boolean;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ darkMode }) => {
  const { reports } = useChat();
  const { currentUser } = useAuth();

  if (!currentUser?.isAdmin) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <ShieldAlert className="w-16 h-16 text-red-500 mx-auto" />
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-sm text-zinc-400">You must be logged in as an administrator to access the PODA AI CHAT Admin Dashboard.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight flex items-center space-x-3">
            <ShieldAlert className="w-8 h-8 text-red-500" />
            <span>Admin Control Center</span>
          </h1>
          <p className="text-sm text-zinc-400 mt-1">Platform moderation, safety review, and user management.</p>
        </div>
        <div className="px-4 py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-bold">
          ADMIN MODE ACTIVE
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <p className="text-xs font-medium text-zinc-400">Active Online Users</p>
          <h3 className="text-3xl font-extrabold mt-2 text-emerald-500">1,428</h3>
        </div>
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <p className="text-xs font-medium text-zinc-400">Pending Safety Reports</p>
          <h3 className="text-3xl font-extrabold mt-2 text-amber-500">{reports.length}</h3>
        </div>
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <p className="text-xs font-medium text-zinc-400">Active Chat Sessions</p>
          <h3 className="text-3xl font-extrabold mt-2 text-teal-400">314</h3>
        </div>
      </div>

      {/* Reports Review Section */}
      <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
        <h2 className="text-lg font-bold mb-4 flex items-center space-x-2">
          <Flag className="w-5 h-5 text-red-500" />
          <span>Reported Conversations & Users</span>
        </h2>

        {reports.length === 0 ? (
          <div className="text-center py-12 text-zinc-400">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3 opacity-80" />
            <p className="text-sm font-medium">All clear! No pending safety reports.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reports.map(report => (
              <div key={report.id} className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${darkMode ? 'bg-zinc-800/50 border-zinc-700' : 'bg-zinc-50 border-zinc-200'}`}>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-red-500/10 text-red-400 text-xs font-bold">
                      {report.reason}
                    </span>
                    <span className="text-xs text-zinc-400">{new Date(report.timestamp).toLocaleString()}</span>
                  </div>
                  <p className="text-sm font-medium text-zinc-200">{report.details || 'No additional details provided.'}</p>
                  <p className="text-xs text-zinc-500 mt-1">Reported User ID: {report.reportedUserId}</p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => alert("User account suspended.")}
                    className="px-3.5 py-2 rounded-xl bg-red-500 text-white text-xs font-semibold hover:opacity-90 flex items-center space-x-1"
                  >
                    <Ban className="w-4 h-4" />
                    <span>Suspend User</span>
                  </button>
                  <button
                    onClick={() => alert("Report dismissed.")}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold ${darkMode ? 'border-zinc-700 hover:bg-zinc-700 text-zinc-300' : 'border-zinc-300 hover:bg-zinc-100 text-zinc-700'}`}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
