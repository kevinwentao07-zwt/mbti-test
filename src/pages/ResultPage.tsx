import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useQuizStore } from '../store/quizStore'
import { useAuthStore } from '../store/authStore'
import { getPersonalityType } from '../data/personality-types'
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip,
} from 'recharts'
import { useState, useEffect } from 'react'
import { Share2, RotateCcw, Check, Briefcase, Heart, Users, Zap, BookOpen } from 'lucide-react'
import { encodeResult } from '../lib/shareEncoder'

const sceneIcons: Record<string, React.ReactNode> = {
  '工作': <Briefcase size={16} />,
  '恋爱': <Heart size={16} />,
  '社交': <Users size={16} />,
  '压力': <Zap size={16} />,
}

const compatColors = {
  best: { bg: 'bg-emerald-500/20', border: 'border-emerald-500/40', text: 'text-emerald-400', label: '最佳' },
  good: { bg: 'bg-blue-500/20', border: 'border-blue-500/40', text: 'text-blue-400', label: '良好' },
  neutral: { bg: 'bg-yellow-500/20', border: 'border-yellow-500/40', text: 'text-yellow-400', label: '一般' },
  challenge: { bg: 'bg-red-500/20', border: 'border-red-500/40', text: 'text-red-400', label: '挑战' },
}

export default function ResultPage() {
  const navigate = useNavigate()
  const { result, resetQuiz } = useQuizStore()
  const { user, saveResult } = useAuthStore()
  const [activeScene, setActiveScene] = useState('工作')
  const [copied, setCopied] = useState(false)
  const [savedToHistory, setSavedToHistory] = useState(false)

  if (!result) {
    navigate('/')
    return null
  }

  const typeData = getPersonalityType(result.type)

  useEffect(() => {
    if (user && !savedToHistory) {
      saveResult(result)
      setSavedToHistory(true)
    }
  }, [])

  const radarData = [
    { dim: 'E/I', value: result.scores.EI.winnerPct, full: 100 },
    { dim: 'S/N', value: result.scores.SN.winnerPct, full: 100 },
    { dim: 'T/F', value: result.scores.TF.winnerPct, full: 100 },
    { dim: 'J/P', value: result.scores.JP.winnerPct, full: 100 },
  ]

  const dimBars = [
    {
      left: 'E', right: 'I',
      leftPct: result.scores.EI.winner === 'E' ? result.scores.EI.winnerPct : result.scores.EI.loserPct,
      rightPct: result.scores.EI.winner === 'I' ? result.scores.EI.winnerPct : result.scores.EI.loserPct,
      winner: result.scores.EI.winner,
      color: '#7C3AED',
    },
    {
      left: 'S', right: 'N',
      leftPct: result.scores.SN.winner === 'S' ? result.scores.SN.winnerPct : result.scores.SN.loserPct,
      rightPct: result.scores.SN.winner === 'N' ? result.scores.SN.winnerPct : result.scores.SN.loserPct,
      winner: result.scores.SN.winner,
      color: '#4F46E5',
    },
    {
      left: 'T', right: 'F',
      leftPct: result.scores.TF.winner === 'T' ? result.scores.TF.winnerPct : result.scores.TF.loserPct,
      rightPct: result.scores.TF.winner === 'F' ? result.scores.TF.winnerPct : result.scores.TF.loserPct,
      winner: result.scores.TF.winner,
      color: '#06B6D4',
    },
    {
      left: 'J', right: 'P',
      leftPct: result.scores.JP.winner === 'J' ? result.scores.JP.winnerPct : result.scores.JP.loserPct,
      rightPct: result.scores.JP.winner === 'P' ? result.scores.JP.winnerPct : result.scores.JP.loserPct,
      winner: result.scores.JP.winner,
      color: '#10B981',
    },
  ]

  const handleShare = () => {
    const encoded = encodeResult(result)
    const url = `${window.location.origin}/share/${encoded}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleRetake = () => {
    resetQuiz()
    navigate('/quiz')
  }

  return (
    <div className="min-h-screen bg-[#0F0A1E] pb-20">
      {/* Hero Banner */}
      <motion.section
        className="relative pt-24 pb-16 px-4 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${typeData.gradientFrom}60 0%, ${typeData.gradientTo}40 50%, transparent 100%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0F0A1E]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-6xl mb-4">{typeData.emoji}</div>
            <div className="text-xs uppercase tracking-[0.3em] text-[#A89CC8] mb-3">
              你的人格类型是
            </div>
            <h1 className="text-7xl md:text-9xl font-bold mb-4 tracking-wider" style={{ color: typeData.color }}>
              {typeData.type}
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">
              {typeData.name} · {typeData.englishName}
            </h2>
            <p className="text-lg text-[#A89CC8] mb-8 italic">"{typeData.tagline}"</p>
            <div className="flex flex-wrap gap-2 justify-center mb-8">
              {typeData.traits.map((trait, i) => (
                <motion.span
                  key={trait}
                  className="px-4 py-1.5 rounded-full text-sm font-medium"
                  style={{ backgroundColor: `${typeData.color}25`, color: typeData.color, border: `1px solid ${typeData.color}40` }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  {trait}
                </motion.span>
              ))}
            </div>
            <div className="flex items-center justify-center gap-3">
              <motion.button
                onClick={handleShare}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-all"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {copied ? <Check size={16} className="text-emerald-400" /> : <Share2 size={16} />}
                {copied ? '链接已复制！' : '分享结果'}
              </motion.button>
              <motion.button
                onClick={handleRetake}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-[#A89CC8] hover:border-white/20 hover:text-white transition-all"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <RotateCcw size={16} />
                重新测试
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <div className="max-w-4xl mx-auto px-4 space-y-8">
        {/* Dimension Visualization */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-8">四维度得分</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Radar Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="dim" tick={{ fill: '#A89CC8', fontSize: 14 }} />
                  <Radar
                    dataKey="value"
                    stroke={typeData.color}
                    fill={typeData.color}
                    fillOpacity={0.25}
                    strokeWidth={2}
                  />
                  <Tooltip
                    contentStyle={{ background: '#1A1035', border: `1px solid ${typeData.color}40`, borderRadius: 12, color: '#fff' }}
                    formatter={(v: any) => [`${v ?? 0}%`, '倾向强度'] as [string, string]}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Dimension Bars */}
            <div className="space-y-5">
              {dimBars.map((bar, i) => (
                <div key={bar.left}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className={bar.winner === bar.left ? 'text-white font-semibold' : 'text-[#6B5FA0]'}>
                      {bar.left} {bar.leftPct}%
                    </span>
                    <span className={bar.winner === bar.right ? 'text-white font-semibold' : 'text-[#6B5FA0]'}>
                      {bar.rightPct}% {bar.right}
                    </span>
                  </div>
                  <div className="h-2.5 bg-white/10 rounded-full overflow-hidden flex">
                    <motion.div
                      className="h-full rounded-l-full"
                      style={{ background: bar.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.leftPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                    />
                    <motion.div
                      className="h-full rounded-r-full bg-white/20"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${bar.rightPct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Overview */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
            <BookOpen size={20} style={{ color: typeData.color }} /> 深度解读
          </h3>
          <p className="text-[#A89CC8] leading-relaxed mb-8">{typeData.overview}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-emerald-400 mb-3">✨ 核心优势</h4>
              <ul className="space-y-2">
                {typeData.strengths.map(s => (
                  <li key={s} className="flex items-start gap-2 text-sm text-[#A89CC8]">
                    <span className="text-emerald-400 mt-0.5">•</span>{s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-orange-400 mb-3">⚠️ 成长盲区</h4>
              <ul className="space-y-2">
                {typeData.weaknesses.map(w => (
                  <li key={w} className="flex items-start gap-2 text-sm text-[#A89CC8]">
                    <span className="text-orange-400 mt-0.5">•</span>{w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 p-5 rounded-2xl bg-white/5 border border-white/10">
            <h4 className="font-semibold text-violet-400 mb-3">🌱 成长建议</h4>
            <ul className="space-y-2">
              {typeData.growthTips.map(tip => (
                <li key={tip} className="flex items-start gap-2 text-sm text-[#A89CC8]">
                  <span className="text-violet-400 mt-0.5">→</span>{tip}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Career Section */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Briefcase size={20} style={{ color: typeData.color }} /> 职业建议
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {typeData.careers.map((career, i) => (
              <motion.div
                key={career.title}
                className="p-4 rounded-2xl border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8 transition-all"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -2 }}
              >
                <div className="text-2xl mb-2">{career.icon}</div>
                <div className="font-semibold text-white text-sm mb-1">{career.title}</div>
                <div className="text-xs text-[#6B5FA0] leading-relaxed">{career.description}</div>
              </motion.div>
            ))}
          </div>
          <div>
            <h4 className="text-sm font-medium text-[#6B5FA0] mb-3">不太适合的职业方向</h4>
            <div className="flex flex-wrap gap-2">
              {typeData.avoidCareers.map(c => (
                <span key={c} className="px-3 py-1 text-xs rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Daily Life Section */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-6">日常生活表现</h3>
          {/* Scene Tabs */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {typeData.dailyLife.map(scene => (
              <button
                key={scene.scene}
                onClick={() => setActiveScene(scene.scene)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeScene === scene.scene
                    ? 'text-white shadow-lg'
                    : 'bg-white/5 text-[#A89CC8] hover:bg-white/10 hover:text-white'
                }`}
                style={activeScene === scene.scene ? { background: `linear-gradient(135deg, ${typeData.color}80, ${typeData.color}40)`, border: `1px solid ${typeData.color}50` } : {}}
              >
                {sceneIcons[scene.scene]}
                {scene.scene}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            {typeData.dailyLife.filter(s => s.scene === activeScene).map(scene => (
              <motion.ul
                key={scene.scene}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-3"
              >
                {scene.items.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3 text-[#A89CC8] text-sm"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <span className="mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2" style={{ backgroundColor: typeData.color }} />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Compatibility Section */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-4">人格兼容性分析</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {Object.entries(compatColors).map(([level, style]) => (
              <span key={level} className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs ${style.bg} ${style.text} border ${style.border}`}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'currentColor' }} />
                {style.label}匹配
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {typeData.compatibility.map((compat, i) => {
              const style = compatColors[compat.level]
              return (
                <motion.div
                  key={compat.type}
                  className={`relative p-4 rounded-2xl border ${style.bg} ${style.border} group cursor-default`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.04 }}
                >
                  <div className={`text-lg font-bold ${style.text}`}>{compat.type}</div>
                  <div className={`text-xs mt-0.5 ${style.text} opacity-70`}>{style.label}</div>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 rounded-xl bg-[#1A1035] border border-white/10 text-xs text-[#A89CC8] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 shadow-xl">
                    {compat.description}
                    <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-[#1A1035] border-b border-r border-white/10 rotate-45" />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
