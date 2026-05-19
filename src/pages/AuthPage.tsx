import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Eye, EyeOff, User, Mail, Lock } from 'lucide-react'

export default function AuthPage() {
  const navigate = useNavigate()
  const { register, login, error, clearError } = useAuthStore()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [localError, setLocalError] = useState('')

  const setField = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }))
    setLocalError('')
    clearError()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLocalError('')

    if (mode === 'register') {
      if (!form.username.trim()) { setLocalError('请输入用户名'); return }
      if (!form.email.includes('@')) { setLocalError('请输入有效的邮箱地址'); return }
      if (form.password.length < 6) { setLocalError('密码至少6位'); return }
    } else {
      if (!form.email.trim()) { setLocalError('请输入邮箱或用户名'); return }
      if (!form.password) { setLocalError('请输入密码'); return }
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 600)) // Simulate async

    let ok: boolean
    if (mode === 'register') {
      ok = register(form.username, form.email, form.password)
    } else {
      ok = login(form.email, form.password)
    }

    setLoading(false)
    if (ok) navigate('/history')
  }

  const displayError = localError || error

  return (
    <div className="min-h-screen bg-[#0F0A1E] flex items-center justify-center px-4">
      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #4F46E5 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.3, 1], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">🧠</div>
            <h1 className="text-2xl font-bold text-white">MBTI 人格测试</h1>
          </div>

          {/* Tab Switch */}
          <div className="flex p-1 bg-white/10 rounded-2xl mb-8">
            {(['login', 'register'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => { setMode(tab); setLocalError(''); clearError() }}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  mode === tab
                    ? 'bg-white/15 text-white shadow-sm'
                    : 'text-[#A89CC8] hover:text-white'
                }`}
              >
                {tab === 'login' ? '登录' : '注册'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'register' && (
              <div>
                <label className="block text-sm text-[#A89CC8] mb-2">用户名</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B5FA0]" />
                  <input
                    type="text"
                    value={form.username}
                    onChange={e => setField('username', e.target.value)}
                    placeholder="输入用户名"
                    className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#6B5FA0] focus:outline-none focus:border-violet-500/60 transition-colors"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm text-[#A89CC8] mb-2">
                {mode === 'login' ? '邮箱 / 用户名' : '邮箱'}
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B5FA0]" />
                <input
                  type={mode === 'register' ? 'email' : 'text'}
                  value={form.email}
                  onChange={e => setField('email', e.target.value)}
                  placeholder={mode === 'login' ? '邮箱或用户名' : '输入邮箱'}
                  className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#6B5FA0] focus:outline-none focus:border-violet-500/60 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#A89CC8] mb-2">密码</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B5FA0]" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setField('password', e.target.value)}
                  placeholder="输入密码（至少6位）"
                  className="w-full pl-11 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#6B5FA0] focus:outline-none focus:border-violet-500/60 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B5FA0] hover:text-white transition-colors"
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {displayError && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-xl"
              >
                {displayError}
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl font-semibold text-white relative overflow-hidden"
              style={{ background: loading ? 'rgba(124,58,237,0.5)' : 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
              whileHover={loading ? {} : { scale: 1.02 }}
              whileTap={loading ? {} : { scale: 0.98 }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <motion.span
                    className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  />
                  处理中...
                </span>
              ) : (mode === 'login' ? '登录' : '注册')}
            </motion.button>
          </form>

          <p className="text-center text-sm text-[#6B5FA0] mt-6">
            {mode === 'login' ? '还没有账号？' : '已有账号？'}
            <button
              onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setLocalError(''); clearError() }}
              className="text-violet-400 hover:text-violet-300 ml-1 font-medium transition-colors"
            >
              {mode === 'login' ? '立即注册' : '去登录'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
