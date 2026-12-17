import React from 'react';
import { Shield, ShieldCheck, AlertCircle, Lock, UserCheck } from 'lucide-react';

interface SafetyPageProps {
  darkMode: boolean;
}

export const SafetyPage: React.FC<SafetyPageProps> = ({ darkMode }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto text-emerald-500">
          <Shield className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">Safety & Community Guidelines</h1>
        <p className="text-sm text-zinc-400">PODA AI CHAT is designed to be a safe, clean, and respectful platform for meaningful conversations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <Lock className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold">Absolute Privacy</h2>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Never share private information such as your phone number, exact address, bank details, or passwords with strangers. PODA AI CHAT never exposes your email or IP address.
          </p>
        </div>

        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <UserCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold">18+ Age Restriction</h2>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Our platform strictly prohibits minors. All users must confirm they are at least 18 years of age during registration. Any suspected underage accounts are immediately suspended.
          </p>
        </div>

        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold">Zero Tolerance for Abuse</h2>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Harassment, hate speech, threats, nudity, or spam will result in immediate bans and blacklisting of your device and account.
          </p>
        </div>

        <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold">Report & Block Instantly</h2>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            If anyone makes you uncomfortable, click the Report button at the top of the chat or skip to the next stranger instantly. Our moderation team reviews all reports.
          </p>
        </div>
      </div>
    </div>
  );
};
