import React, { useState } from 'react';
import { User, Shield, Trash2, Save, Sparkles, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface ProfileSettingsProps {
  darkMode: boolean;
}

export const ProfileSettings: React.FC<ProfileSettingsProps> = ({ darkMode }) => {
  const { currentUser, updateUserProfile, deleteAccount } = useAuth();
  const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
  const [country, setCountry] = useState(currentUser?.country || 'Bangladesh');
  const [interestInput, setInterestInput] = useState(currentUser?.interests?.join(', ') || '');
  const [success, setSuccess] = useState('');

  if (!currentUser) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const interests = interestInput.split(',').map(i => i.trim()).filter(Boolean);
    await updateUserProfile({
      displayName,
      country,
      interests
    });
    setSuccess('Profile updated successfully.');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete your PODA AI CHAT account? This action cannot be undone.")) {
      await deleteAccount();
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Account & Profile Settings</h1>
        <p className="text-sm text-zinc-400 mt-1">Manage your public presence and privacy preferences.</p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
          {success}
        </div>
      )}

      <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}>
        <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-zinc-800">
          <img src={currentUser.avatar} alt="Avatar" className="w-16 h-16 rounded-2xl bg-zinc-800 border border-emerald-500/30" />
          <div>
            <h2 className="text-lg font-bold">{currentUser.displayName}</h2>
            <p className="text-xs text-zinc-400">{currentUser.email}</p>
            <div className="mt-1 inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs bg-emerald-500/10 text-emerald-400 font-medium">
              <span>Age {currentUser.age} (Verified 18+)</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">Display Name</label>
            <input
              type="text"
              required
              value={displayName}
              onChange={e => setDisplayName(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">Country</label>
            <select
              value={country}
              onChange={e => setCountry(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`}
            >
              <option value="Bangladesh">Bangladesh</option>
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
              <option value="Germany">Germany</option>
              <option value="Worldwide">Worldwide</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">Interests (Comma separated)</label>
            <input
              type="text"
              value={interestInput}
              onChange={e => setInterestInput(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none ${darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'}`}
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-sm hover:opacity-95 shadow-lg shadow-emerald-500/20 flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </form>
      </div>

      {/* Danger Zone */}
      <div className={`p-6 rounded-2xl border border-red-500/20 ${darkMode ? 'bg-zinc-900' : 'bg-white'}`}>
        <h2 className="text-lg font-bold text-red-400 mb-2 flex items-center space-x-2">
          <AlertTriangle className="w-5 h-5" />
          <span>Danger Zone</span>
        </h2>
        <p className="text-xs text-zinc-400 mb-4">Deleting your account removes all your profile data and friend connections immediately.</p>
        
        <button
          onClick={handleDelete}
          className="px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold hover:bg-red-500 hover:text-white transition-all flex items-center space-x-2"
        >
          <Trash2 className="w-4 h-4" />
          <span>Delete My Account</span>
        </button>
      </div>
    </div>
  );
};
