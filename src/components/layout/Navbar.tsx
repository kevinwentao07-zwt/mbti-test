import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { LogIn, LogOut, History, Brain } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const navLinks = [
    { to: '/', label: '首页' },
    { to: '/quiz', label: '开始测试' },
    { to: '/history', label: '历史记录' },
  ]

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
            <Brain size={16} className="text-white" />
          </div>
          <span className="font-bold text-white text-lg">MBTI</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all ${
                location.pathname === link.to
                  ? 'bg-white/15 text-white'
                  : 'text-[#A89CC8] hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/history')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm text-[#A89CC8] hover:text-white hover:bg-white/10 transition-all"
              >
                <History size={15} />
                <span className="hidden sm:inline">{user.username}</span>
              </button>
              <button
                onClick={() => { logout(); navigate('/') }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm text-[#6B5FA0] hover:text-red-400 hover:bg-red-500/10 transition-all"
              >
                <LogOut size={15} />
                <span className="hidden sm:inline">退出</span>
              </button>
            </div>
          ) : (
            <motion.button
              onClick={() => navigate('/auth')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white border border-violet-500/40 hover:border-violet-400/70 hover:bg-violet-500/10 transition-all"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <LogIn size={15} />
              登录
            </motion.button>
          )}
        </div>
      </div>
    </motion.nav>
  )
}
