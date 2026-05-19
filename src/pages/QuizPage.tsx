import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useQuizStore } from '../store/quizStore'
import { questionsQuick } from '../data/questions-quick'
import { questionsDeep } from '../data/questions-deep'
import { useEffect } from 'react'
import { ChevronLeft, Zap, Brain } from 'lucide-react'

const dimLabel: Record<string, string> = {
  'E/I': '外向 / 内向',
  'S/N': '感知 / 直觉',
  'T/F': '思考 / 情感',
  'J/P': '判断 / 灵活',
}

export default function QuizPage() {
  const navigate = useNavigate()
  const {
    phase, currentIndex, answers, isCompleted, showDeepModal,
    setAnswer, goNext, goPrev, acceptDeepTest, skipDeepTest,
  } = useQuizStore()

  const questions = phase === 'quick' ? questionsQuick : questionsDeep
  const current = questions[currentIndex]
  const answered = answers[current.id]
  const progress = ((currentIndex + (answered ? 1 : 0)) / questions.length) * 100

  useEffect(() => {
    if (isCompleted) navigate('/result')
  }, [isCompleted, navigate])

  return (
    <div className="min-h-screen bg-[#0F0A1E] flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)' }} />
      </div>

      {/* Header Progress */}
      <div className="relative z-10 sticky top-0 pt-20 pb-6 px-4 bg-gradient-to-b from-[#0F0A1E] to-transparent">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${phase === 'quick' ? 'bg-violet-500/20 text-violet-300' : 'bg-cyan-500/20 text-cyan-300'}`}>
                {phase === 'quick' ? <Zap size={12} /> : <Brain size={12} />}
                {phase === 'quick' ? '简版测试' : '深度测试'}
              </div>
              <span className="text-[#6B5FA0] text-sm">
                {dimLabel[current.dim] || current.dim}
              </span>
            </div>
            <span className="text-white font-semibold">
              {currentIndex + 1}
              <span className="text-[#6B5FA0]"> / {questions.length}</span>
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #7C3AED, #06B6D4)' }}
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 30 }}
            />
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${phase}-${currentIndex}`}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {/* Question */}
              <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
                <div className="text-xs text-[#6B5FA0] mb-4 uppercase tracking-wider">
                  第 {currentIndex + 1} 题
                </div>
                <h2 className="text-xl md:text-2xl font-semibold text-white leading-relaxed">
                  {current.q}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-4">
                {(['A', 'B'] as const).map((choice) => {
                  const label = choice === 'A' ? current.A : current.B
                  const isSelected = answered === choice
                  return (
                    <motion.button
                      key={choice}
                      onClick={() => setAnswer(current.id, choice)}
                      className={`w-full text-left p-6 rounded-2xl border transition-all duration-200 ${
                        isSelected
                          ? 'border-violet-500 bg-violet-500/20 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]'
                          : 'border-white/10 bg-white/5 text-[#A89CC8] hover:border-white/20 hover:bg-white/8 hover:text-white'
                      }`}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-colors ${
                          isSelected
                            ? 'border-violet-400 bg-violet-500 text-white'
                            : 'border-white/20 text-[#6B5FA0]'
                        }`}>
                          {choice}
                        </div>
                        <span className="text-base leading-relaxed pt-0.5">{label}</span>
                      </div>
                    </motion.button>
                  )
                })}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8">
                <button
                  onClick={goPrev}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm transition-all ${
                    currentIndex === 0 && phase === 'quick'
                      ? 'opacity-30 cursor-not-allowed text-[#6B5FA0]'
                      : 'text-[#A89CC8] hover:text-white hover:bg-white/10'
                  }`}
                  disabled={currentIndex === 0 && phase === 'quick'}
                >
                  <ChevronLeft size={16} />
                  上一题
                </button>

                <motion.button
                  onClick={goNext}
                  disabled={!answered}
                  className={`px-8 py-3 rounded-xl font-semibold text-sm transition-all ${
                    answered
                      ? 'text-white shadow-[0_0_20px_rgba(124,58,237,0.4)] cursor-pointer'
                      : 'bg-white/5 text-[#6B5FA0] cursor-not-allowed'
                  }`}
                  style={answered ? { background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' } : {}}
                  whileHover={answered ? { scale: 1.03 } : {}}
                  whileTap={answered ? { scale: 0.97 } : {}}
                >
                  {currentIndex === questions.length - 1
                    ? (phase === 'quick' ? '查看结果' : '完成测试')
                    : '下一题'}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Deep Test Modal */}
      <AnimatePresence>
        {showDeepModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={skipDeepTest} />
            <motion.div
              className="relative max-w-md w-full p-8 rounded-3xl border border-white/10 bg-[#1A1035]/90 backdrop-blur-xl shadow-2xl"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="text-center">
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-2xl font-bold text-white mb-3">简版测试完成！</h3>
                <p className="text-[#A89CC8] mb-6 leading-relaxed">
                  你已完成 26 题简版测试。继续完成 93 题深度版，
                  将获得更精准的人格分析结果。
                </p>
                <div className="flex flex-col gap-3">
                  <motion.button
                    onClick={acceptDeepTest}
                    className="w-full py-4 rounded-2xl font-semibold text-white"
                    style={{ background: 'linear-gradient(135deg, #7C3AED, #4F46E5)' }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    继续深度测试（67题）
                  </motion.button>
                  <motion.button
                    onClick={skipDeepTest}
                    className="w-full py-4 rounded-2xl font-semibold text-[#A89CC8] border border-white/10 hover:border-white/20 hover:text-white transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    查看当前结果
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
