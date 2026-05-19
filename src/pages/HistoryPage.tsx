import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useQuizStore } from '../store/quizStore'
import { getPersonalityType } from '../data/personality-types'
import { Trash2, Eye, Clock, ChevronRight } from 'lucide-react'
import type { HistoryRecord } from '../types'

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function HistoryCard({ record, onView, onDelete }: { record: HistoryRecord; onView: () => void; onDelete: () => void }) {
  const typeData = getPersonalityType(record.result.type)
  const { scores } = record.result
  const dimBars = [
    { label: `${scores.EI.winner}`, pct: scores.EI.winnerPct, color: '#7C3AED' },
    { label: `${scores.SN.winner}`, pct: scores.SN.winnerPct, color: '#4F46E5' },
    { label: `${scores.TF.winner}`, pct: scores.TF.winnerPct, color: '#06B6D4' },
    { label: `${scores.JP.winner}`, pct: scores.JP.winnerPct, color: '#10B981' },
  ]

  return (
    <motion.div
      className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/20 transition-all group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ background: `${typeData.color}20`, border: `1px solid ${typeData.color}40` }}
          >
            {typeData.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xl font-bold" style={{ color: typeData.color }}>{record.result.type}</span>
              <span className="text-sm text-[#A89CC8]">· {typeData.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${record.result.phase === 'deep' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-violet-500/20 text-violet-400'}`}>
                {record.result.phase === 'deep' ? '深度版' : '简版'}
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-[#6B5FA0] mb-3">
              <Clock size={11} />
              {formatDate(record.result.completedAt)}
            </div>
            {/* Mini dim bars */}
            <div className="flex gap-2">
              {dimBars.map(bar => (
                <div key={bar.label} className="flex items-center gap-1">
                  <div className="w-12 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${bar.pct}%`, background: bar.color }}
                    />
                  </div>
                  <span className="text-xs font-medium" style={{ color: bar.color }}>{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <motion.button
            onClick={onView}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 text-[#A89CC8] hover:bg-white/15 hover:text-white transition-all text-sm"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Eye size={14} />
            查看
          </motion.button>
          <motion.button
            onClick={onDelete}
            className="p-2 rounded-xl text-[#6B5FA0] hover:bg-red-500/10 hover:text-red-400 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Trash2 size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function HistoryPage() {
  const navigate = useNavigate()
  const { user, history, deleteHistory } = useAuthStore()
  const { result: currentResult } = useQuizStore()

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0F0A1E] flex items-center justify-center px-4">
        <motion.div
          className="text-center max-w-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-6xl mb-6">🔐</div>
          <h2 className="text-2xl font-bold text-white mb-3">登录后查看历史</h2>
          <p className="text-[#A89CC8] mb-8">注册账号即可保存你的每次测试结果，随时回顾人格变化历程。</p>
          <div className="flex flex-col gap-3">
            <motion.button
              onClick={() => navigate('/auth')}
              className="py-3 rounded-xl font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              登录 / 注册
            </motion.button>
            {currentResult && (
              <motion.button
                onClick={() => navigate('/result')}
                className="py-3 rounded-xl font-semibold text-[#A89CC8] border border-white/10 hover:border-white/20 hover:text-white transition-all"
                whileHover={{ scale: 1.03 }}
              >
                查看当前结果
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0F0A1E] pt-24 pb-20 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white">测试历史</h1>
            <span className="px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-sm font-medium">
              {history.length} 次
            </span>
          </div>
          <p className="text-[#6B5FA0]">Hi，{user.username}！这是你的所有测试记录</p>
        </motion.div>

        {history.length === 0 ? (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-6xl mb-6">📋</div>
            <h3 className="text-xl font-semibold text-white mb-3">暂无测试记录</h3>
            <p className="text-[#A89CC8] mb-8">完成一次测试，结果将自动保存在这里</p>
            <motion.button
              onClick={() => navigate('/quiz')}
              className="px-8 py-3 rounded-xl font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
              whileHover={{ scale: 1.05 }}
            >
              开始测试
              <ChevronRight size={16} className="inline ml-1" />
            </motion.button>
          </motion.div>
        ) : (
          <AnimatePresence>
            <div className="space-y-4">
              {history.map((record) => (
                <HistoryCard
                  key={record.id}
                  record={record}
                  onView={() => navigate(`/share/${btoa(JSON.stringify(record.result))}`)}
                  onDelete={() => deleteHistory(record.id)}
                />
              ))}
            </div>
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}
