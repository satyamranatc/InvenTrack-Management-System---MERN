import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight, Loader2, Package, Key, User } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL;

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center p-6 transition-colors duration-500">
      <div className="absolute inset-0 bg-grid-slate-200/[0.05] dark:bg-grid-white/[0.02] pointer-events-none" />
      
      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-[2.5rem] shadow-2xl shadow-indigo-500/40 mb-4 animate-bounce-slow">
            <Package className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">System Access</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Initialize secure terminal session</p>
        </div>

        <div className="premium-card p-10 bg-white/80 dark:bg-slate-900/50 backdrop-blur-2xl border border-slate-200 dark:border-slate-800 shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-black uppercase tracking-widest rounded-xl text-center">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Identity (Email)</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  placeholder="admin@inventrack.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Access Protocol (Password)</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed group active:scale-95"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>Authorize Session <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>

          {/* Quick Access Divider */}
          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800/60"></div>
            <span className="flex-shrink mx-4 text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Quick Access Keys</span>
            <div className="flex-grow border-t border-slate-200 dark:border-slate-800/60"></div>
          </div>

          {/* Quick Access Credentials Grid */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { role: 'Admin', email: 'admin@inventrack.com', pass: 'admin123', icon: ShieldCheck, color: 'text-indigo-500 dark:text-indigo-400', desc: 'Full Access', disabled: false },
              { role: 'Manager', email: 'manager@inventrack.com', pass: 'manager123', icon: Key, color: 'text-slate-400 dark:text-slate-600', desc: 'Coming Soon', disabled: true },
              { role: 'Staff', email: 'staff@inventrack.com', pass: 'staff123', icon: User, color: 'text-slate-400 dark:text-slate-600', desc: 'Coming Soon', disabled: true }
            ].map((acc) => {
              const Icon = acc.icon;
              return (
                <button
                  key={acc.role}
                  type="button"
                  disabled={acc.disabled}
                  onClick={() => {
                    if (!acc.disabled) {
                      setEmail(acc.email);
                      setPassword(acc.pass);
                    }
                  }}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300 ${
                    acc.disabled 
                      ? 'bg-slate-100/20 dark:bg-slate-950/20 border-slate-100/50 dark:border-slate-900/50 opacity-40 cursor-not-allowed'
                      : 'bg-slate-50/50 dark:bg-black/20 border-slate-200/60 dark:border-slate-800/60 hover:border-indigo-500 dark:hover:border-indigo-500 hover:bg-indigo-50/20 dark:hover:bg-indigo-500/5 group active:scale-95 cursor-pointer'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${acc.color} mb-1 ${!acc.disabled && 'group-hover:scale-110'} transition-transform`} />
                  <span className="text-[11px] font-black text-slate-800 dark:text-slate-200 uppercase tracking-wide">{acc.role}</span>
                  <span className={`text-[8px] font-semibold mt-0.5 ${acc.disabled ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'}`}>{acc.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                AES-256 Encrypted Connection
            </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow { animation: bounce-slow 3s infinite ease-in-out; }
      `}} />
    </div>
  );
}
