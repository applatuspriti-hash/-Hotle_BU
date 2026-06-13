import { useState } from 'react'
import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function Login() {
  const { login, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [shake, setShake] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const ok = login(email, password)
    setLoading(false)
    if (!ok) {
      setShake(true)
      setTimeout(() => setShake(false), 500)
    }
  }

  return (
    <div className="min-h-screen bg-ink flex">
      {/* Left — branding panel */}
      <div className="hidden lg:flex flex-col justify-between w-[52%] bg-ink-light px-16 py-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full border border-white/5" />
        <div className="absolute -top-16 -left-16 w-[280px] h-[280px] rounded-full border border-white/5" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full border border-white/5" />
        <div className="absolute bottom-0 right-0 w-[320px] h-[320px] rounded-full border border-gold/10" />

        {/* Logo */}
        <div className="relative z-10">
          <p className="font-display text-4xl text-white tracking-tight">Lumière</p>
          <p className="text-xs uppercase tracking-[0.28em] text-gold mt-1">Collection · Property Management</p>
        </div>

        {/* Quote */}
        <div className="relative z-10">
          <span className="block w-8 h-px bg-gold mb-6" />
          <blockquote className="font-display text-2xl text-white/80 leading-relaxed italic">
            "Luxury is in the details — every arrival, every moment, every memory."
          </blockquote>
          <p className="mt-4 text-sm text-white/30">Lumière Collection · Cabo Verde</p>
        </div>

        {/* Property list */}
        <div className="relative z-10 space-y-3">
          {[
            { name: 'Grand Residence', island: 'Sal', rooms: 22 },
            { name: 'Cidade Histórica', island: 'Santiago', rooms: 18 },
            { name: 'Dunes & Ocean', island: 'Boa Vista', rooms: 26 },
          ].map(p => (
            <div key={p.name} className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
              <span className="text-sm text-white/40">{p.name} · {p.island}</span>
              <span className="ml-auto text-xs font-mono-data text-white/20">{p.rooms} rooms</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right — login form */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 relative">
        {/* Mobile logo */}
        <div className="lg:hidden text-center mb-10">
          <p className="font-display text-3xl text-white">Lumière</p>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mt-1">Collection · PMS</p>
        </div>

        <div className={`w-full max-w-sm ${shake ? 'animate-shake' : ''}`}>
          <div className="mb-8">
            <h1 className="font-display text-3xl text-white font-medium">Welcome back</h1>
            <p className="mt-1.5 text-sm text-white/40">Sign in to your PMS account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-2xs uppercase tracking-widest text-white/30 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="you@lumierecollection.cv"
                  className="w-full h-11 pl-10 pr-4 bg-[#1a2236] border border-white/10 rounded-lg text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-2xs uppercase tracking-widest text-white/30 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  placeholder="••••••••••"
                  className="w-full h-11 pl-10 pr-11 bg-[#1a2236] border border-white/10 rounded-lg text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 hover:text-white/50 transition-colors"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 bg-bordeaux/20 border border-bordeaux/30 rounded-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-bordeaux shrink-0" />
                <p className="text-sm text-bordeaux">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-gold text-ink text-sm font-semibold rounded-lg hover:bg-gold-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Signing in…
                </>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-8 p-4 bg-white/5 border border-white/8 rounded-lg space-y-3">
            <p className="text-2xs uppercase tracking-widest text-white/30 mb-2">Demo Accounts</p>
            {[
              { label: 'General Manager', email: 'elena.tavares@lumierecollection.cv', pw: 'Lumiere2026!' },
              { label: 'Deputy Manager',  email: 'ricardo.andrade@lumierecollection.cv', pw: 'Deputy@2026' },
              { label: 'Front Office',    email: 'sonia.brito@lumierecollection.cv',     pw: 'FrontOffice1!' },
            ].map(u => (
              <button
                key={u.email}
                type="button"
                onClick={() => { setEmail(u.email); setPassword(u.pw) }}
                className="w-full text-left px-3 py-2 rounded-md hover:bg-white/8 transition-colors group"
              >
                <p className="text-xs font-medium text-gold/70 group-hover:text-gold transition-colors">{u.label}</p>
                <p className="text-xs font-mono-data text-white/30 mt-0.5 truncate">{u.email}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="absolute bottom-6 text-xs text-white/15">
          © {new Date().getFullYear()} Lumière Collection · All rights reserved
        </p>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-8px); }
          40%       { transform: translateX(8px); }
          60%       { transform: translateX(-5px); }
          80%       { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.45s ease; }
      `}</style>
    </div>
  )
}
