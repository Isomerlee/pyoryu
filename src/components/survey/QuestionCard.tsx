import { motion } from 'framer-motion'

interface QuestionCardProps {
  question: string
  questionNumber: number
  totalQuestions: number
}

export default function QuestionCard({ question, questionNumber, totalQuestions }: QuestionCardProps) {
  return (
    <div className="text-center text-white">

      <motion.h2
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: [0, 2, -2, 0]
        }}
        transition={{
          duration: 0.6,
          x: {
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut'
          }
        }}
        className="font-semibold leading-relaxed whitespace-pre-line"
        style={{
          fontSize: '2.20vmin', // 18-24px 범위 (responsive)
          marginBottom: '2.20vmin' // 16px (space-y-4)
        }}
      >
        {question}
      </motion.h2>

      {/* Progress indicator - vmin 기반 */}
      <div className="w-full bg-gray-700/30 rounded-full" style={{
        height: '0.55vmin' // 4px (h-1)
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="bg-white rounded-full"
          style={{
            height: '0.55vmin' // 4px (h-1)
          }}
        />
      </div>
    </div>
  )
}
