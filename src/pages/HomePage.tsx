import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { allPersonalityTypes, groupColors, groupNames } from '../data/personality-types'
import type { PersonalityTypeData } from '../types'
import { useState } from 'react'

const dimensions = [
  { pair: 'E / I', left: '外向', right: '内向', desc: '你从外部世界还是内心世界获取能量？', icon: '⚡', color: 'from-violet-600 to-purple-600' },
  { pair: 'S / N', left: '感知', right: '直觉', desc: '你更信任具体事实还是抽象模式？', icon: '🔭', color: 'from-blue-600 to-cyan-600' },
  { pair: 'T / F', left: '思考', right: '情感', desc: '你更倾向于逻辑分析还是价值判断？', icon: '⚖️', color: 'from-emerald-600 to-teal-600' },
  { pair: 'J / P', left: '判断', right: '感知', desc: '你偏好有序计划还是灵活随机应变？', icon: '🗓️', color: 'from-orange-600 to-amber-600' },
]

export default function HomePage() {
  const navigate = useNavigate()
  const [hoveredType, setHoveredType] = useState<string | null>(null)

  const grouped = {
    NT: allPersonalityTypes.filter(t => t.group === 'NT'),
    NF: allPersonalityTypes.filter(t => t.group === 'NF'),
    SJ: allPersonalityTypes.filter(t => t.group === 'SJ'),
    SP: allPersonalityTypes.filter(t => t.group === 'SP'),
  }

  return (
    <div className="min-h-screen bg-[#0F0A1E]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(79,70,229,0.25) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.3, 1], x: [0, -40, 0], y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          />
          <motion.div
            className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 70%)' }}
            animate={{ scale: [1, 1.4, 1], x: [0, 20, 0], y: [0, -40, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
              基于 MBTI 人格理论 · 16种性格类型
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">了解</span>
              <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"> 真实的 </span>
              <span className="text-white">自己</span>
            </h1>
            <p className="text-lg md:text-xl text-[#A89CC8] mb-10 max-w-2xl mx-auto leading-relaxed">
              通过科学的 MBTI 人格测试，发现你独特的思维模式和行为风格。
              <br />深度解析职业方向、人际关系与人生潜能。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                onClick={() => navigate('/quiz')}
                className="relative px-10 py-4 rounded-2xl font-semibold text-lg text-white overflow-hidden group"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="relative z-10">立即开始测试</span>
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: 'linear-gradient(135deg, #6D28D9, #4338CA)' }}
                />
                <div className="absolute inset-0 rounded-2xl border border-violet-400/50 group-hover:border-violet-300/80 transition-colors" />
              </motion.button>
              <motion.button
                onClick={() => document.getElementById('types-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-4 rounded-2xl font-semibold text-lg text-[#A89CC8] border border-white/10 hover:border-white/30 hover:text-white transition-all"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                探索16种类型
              </motion.button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {[
              { value: '16', label: '人格类型' },
              { value: '93', label: '深度题目' },
              { value: '4', label: '核心维度' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-[#6B5FA0] mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-white/40" />
          </div>
        </motion.div>
      </section>

      {/* Dimensions Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">四个核心维度</h2>
            <p className="text-[#A89CC8] text-lg">MBTI 通过四对维度来描述人格特征</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dimensions.map((dim, i) => (
              <motion.div
                key={dim.pair}
                className="relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/20 transition-all group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div className={`text-3xl mb-4`}>{dim.icon}</div>
                <div className={`text-xl font-bold bg-gradient-to-r ${dim.color} bg-clip-text text-transparent mb-1`}>
                  {dim.pair}
                </div>
                <div className="text-sm text-[#A89CC8] mb-3">
                  {dim.left} vs {dim.right}
                </div>
                <p className="text-sm text-[#6B5FA0] leading-relaxed">{dim.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 16 Types Section */}
      <section id="types-section" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">16 种人格类型</h2>
            <p className="text-[#A89CC8] text-lg">每种类型都有其独特的魅力，没有优劣之分</p>
          </motion.div>

          {(Object.entries(grouped) as [string, PersonalityTypeData[]][]).map(([group, types], gi) => (
            <div key={group} className="mb-12">
              <motion.div
                className="flex items-center gap-3 mb-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.1 }}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: groupColors[group] }} />
                <span className="font-semibold text-white">{group}</span>
                <span className="text-[#A89CC8]">· {groupNames[group]}</span>
              </motion.div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {types.map((t, ti) => (
                  <motion.div
                    key={t.type}
                    className="relative p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm cursor-pointer overflow-hidden group"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.1 + ti * 0.05 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    onHoverStart={() => setHoveredType(t.type)}
                    onHoverEnd={() => setHoveredType(null)}
                    onClick={() => navigate('/quiz')}
                  >
                    {/* Glow on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"
                      style={{ background: `radial-gradient(circle at center, ${t.color}20 0%, transparent 70%)` }}
                    />
                    <div className="relative z-10">
                      <div className="text-2xl mb-2">{t.emoji}</div>
                      <div className="text-xl font-bold text-white mb-1">{t.type}</div>
                      <div className="text-sm font-medium mb-3" style={{ color: t.color }}>{t.name}</div>
                      <div
                        className={`text-xs text-[#A89CC8] leading-relaxed transition-all duration-300 ${hoveredType === t.type ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0'} overflow-hidden`}
                      >
                        {t.tagline}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {t.traits.slice(0, 2).map(trait => (
                          <span
                            key={trait}
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: `${t.color}20`, color: t.color }}
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-24 px-4">
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="p-10 rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-900/20 to-indigo-900/20 backdrop-blur-sm">
            <div className="text-4xl mb-4">🧠</div>
            <h3 className="text-2xl font-bold text-white mb-3">准备好了解自己了吗？</h3>
            <p className="text-[#A89CC8] mb-8">仅需 3-5 分钟完成简版测试，即可获得你的专属人格报告</p>
            <motion.button
              onClick={() => navigate('/quiz')}
              className="px-12 py-4 rounded-2xl font-semibold text-lg text-white"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              开始测试
            </motion.button>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
