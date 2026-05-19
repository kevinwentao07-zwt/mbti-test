import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { decodeResult } from '../lib/shareEncoder'
import { getPersonalityType } from '../data/personality-types'
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer,
} from 'recharts'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Briefcase, Heart, Users, Zap } from 'lucide-react'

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

export default function SharePage() {
  const { encoded } = useParams<{ encoded: string }>()
  const navigate = useNavigate()
  const [activeScene, setActiveScene] = useState('工作')

  const result = encoded ? decodeResult(encoded) : null

  if (!result) {
    return (
      <div className="min-h-screen bg-[#0F0A1E] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-white mb-3">链接无效或已过期</h2>
          <p className="text-[#A89CC8] mb-6">无法解析测试结果，请检查链接是否正确</p>
          <button onClick={() => navigate('/')} className="px-8 py-3 rounded-xl font-semibold text-white" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
            回到首页
          </button>
        </div>
      </div>
    )
  }

  const typeData = getPersonalityType(result.type)

  const radarData = [
    { dim: 'E/I', value: result.scores.EI.winnerPct },
    { dim: 'S/N', value: result.scores.SN.winnerPct },
    { dim: 'T/F', value: result.scores.TF.winnerPct },
    { dim: 'J/P', value: result.scores.JP.winnerPct },
  ]

  const dimBars = [
    {
      left: 'E', right: 'I',
      leftPct: result.scores.EI.winner === 'E' ? result.scores.EI.winnerPct : result.scores.EI.loserPct,
      rightPct: result.scores.EI.winner === 'I' ? result.scores.EI.winnerPct : result.scores.EI.loserPct,
      winner: result.scores.EI.winner, color: '#7C3AED',
    },
    {
      left: 'S', right: 'N',
      leftPct: result.scores.SN.winner === 'S' ? result.scores.SN.winnerPct : result.scores.SN.loserPct,
      rightPct: result.scores.SN.winner === 'N' ? result.scores.SN.winnerPct : result.scores.SN.loserPct,
      winner: result.scores.SN.winner, color: '#4F46E5',
    },
    {
      left: 'T', right: 'F',
      leftPct: result.scores.TF.winner === 'T' ? result.scores.TF.winnerPct : result.scores.TF.loserPct,
      rightPct: result.scores.TF.winner === 'F' ? result.scores.TF.winnerPct : result.scores.TF.loserPct,
      winner: result.scores.TF.winner, color: '#06B6D4',
    },
    {
      left: 'J', right: 'P',
      leftPct: result.scores.JP.winner === 'J' ? result.scores.JP.winnerPct : result.scores.JP.loserPct,
      rightPct: result.scores.JP.winner === 'P' ? result.scores.JP.winnerPct : result.scores.JP.loserPct,
      winner: result.scores.JP.winner, color: '#10B981',
    },
  ]

  return (
    <div className="min-h-screen bg-[#0F0A1E] pb-20">
      {/* Share Banner */}
      <div className="sticky top-0 z-50 py-2 px-4 bg-violet-600/20 backdrop-blur-sm border-b border-violet-500/20 text-center text-sm text-violet-300">
        📤 这是一份分享的测试结果（只读）
        <button onClick={() => navigate('/quiz')} className="ml-3 underline hover:text-white transition-colors">
          测试我的类型
        </button>
      </div>

      {/* Hero */}
      <motion.section
        className="relative pt-16 pb-16 px-4 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${typeData.gradientFrom}60 0%, ${typeData.gradientTo}40 50%, transparent 100%)` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0F0A1E]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-4">{typeData.emoji}</div>
          <div className="text-xs uppercase tracking-[0.3em] text-[#A89CC8] mb-3">人格类型</div>
          <h1 className="text-7xl md:text-9xl font-bold mb-4 tracking-wider" style={{ color: typeData.color }}>
            {typeData.type}
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">{typeData.name} · {typeData.englishName}</h2>
          <p className="text-lg text-[#A89CC8] mb-8 italic">"{typeData.tagline}"</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {typeData.traits.map((trait, i) => (
              <motion.span
                key={trait}
                className="px-4 py-1.5 rounded-full text-sm font-medium"
                style={{ backgroundColor: `${typeData.color}25`, color: typeData.color, border: `1px solid ${typeData.color}40` }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.07 }}
              >
                {trait}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.section>

      <div className="max-w-4xl mx-auto px-4 space-y-8">
        {/* Dimensions */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-8">四维度得分</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="dim" tick={{ fill: '#A89CC8', fontSize: 14 }} />
                  <Radar dataKey="value" stroke={typeData.color} fill={typeData.color} fillOpacity={0.25} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-5">
              {dimBars.map(bar => (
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
                    <motion.div className="h-full rounded-l-full" style={{ background: bar.color, width: `${bar.leftPct}%` }}
                      initial={{ width: 0 }} whileInView={{ width: `${bar.leftPct}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
                    <motion.div className="h-full rounded-r-full bg-white/20" style={{ width: `${bar.rightPct}%` }}
                      initial={{ width: 0 }} whileInView={{ width: `${bar.rightPct}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Overview */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-5">深度解读</h3>
          <p className="text-[#A89CC8] leading-relaxed mb-6">{typeData.overview}</p>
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
        </motion.div>

        {/* Careers */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-6">职业建议</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {typeData.careers.map(career => (
              <div key={career.title} className="p-4 rounded-2xl border border-white/10 bg-white/5">
                <div className="text-2xl mb-2">{career.icon}</div>
                <div className="font-semibold text-white text-sm mb-1">{career.title}</div>
                <div className="text-xs text-[#6B5FA0]">{career.description}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Daily Life */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-6">日常生活表现</h3>
          <div className="flex gap-2 mb-6 flex-wrap">
            {typeData.dailyLife.map(scene => (
              <button key={scene.scene} onClick={() => setActiveScene(scene.scene)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeScene === scene.scene ? 'text-white' : 'bg-white/5 text-[#A89CC8] hover:bg-white/10 hover:text-white'}`}
                style={activeScene === scene.scene ? { background: `linear-gradient(135deg, ${typeData.color}80, ${typeData.color}40)`, border: `1px solid ${typeData.color}50` } : {}}>
                {sceneIcons[scene.scene]}{scene.scene}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            {typeData.dailyLife.filter(s => s.scene === activeScene).map(scene => (
              <motion.ul key={scene.scene} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
                {scene.items.map((item, i) => (
                  <motion.li key={i} className="flex items-start gap-3 text-[#A89CC8] text-sm" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                    <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: typeData.color }} />{item}
                  </motion.li>
                ))}
              </motion.ul>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Compatibility */}
        <motion.div
          className="p-8 rounded-3xl border border-white/10 bg-white/5"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-white mb-6">兼容性分析</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {typeData.compatibility.map((compat) => {
              const style = compatColors[compat.level]
              return (
                <div key={compat.type} className={`relative p-4 rounded-2xl border ${style.bg} ${style.border} group cursor-default`}>
                  <div className={`text-lg font-bold ${style.text}`}>{compat.type}</div>
                  <div className={`text-xs mt-0.5 ${style.text} opacity-70`}>{style.label}</div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 rounded-xl bg-[#1A1035] border border-white/10 text-xs text-[#A89CC8] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 shadow-xl">
                    {compat.description}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="p-8 rounded-3xl border border-violet-500/20 bg-violet-900/10 text-center"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <div className="text-4xl mb-4">🧠</div>
          <h3 className="text-xl font-bold text-white mb-3">想知道你是什么类型？</h3>
          <p className="text-[#A89CC8] mb-6">只需 3-5 分钟，发现你独特的人格特质</p>
          <button onClick={() => navigate('/quiz')} className="px-10 py-4 rounded-2xl font-semibold text-white" style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}>
            开始测试
          </button>
        </motion.div>
      </div>
    </div>
  )
}
