'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import FloatingElements from '@/components/animations/FloatingElements'
import WaveBackground from '@/components/animations/WaveBackground'

const LetterByLetterReveal = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const letters = text.split('')

  return (
    <span>
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.1,
            delay: delay + index * 0.05
          }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  )
}

export default function CoverPage() {
  return (
    <div className="min-h-screen bg-[#0C1C3C] flex flex-col items-center justify-center relative overflow-hidden">
      <WaveBackground />
      <FloatingElements />

      <div className="w-full text-center text-white space-y-8 relative z-10 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{
            opacity: 1,
            y: [0, -5, 3, -2, 0],
            x: [0, 3, -3, 2, 0],
            scale: [1, 1.02, 0.98, 1.01, 1],
            rotateZ: [0, 1, -1, 0.5, -0.5, 0]
          }}
          transition={{
            duration: 1.2,
            delay: 0.2,
            y: {
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            },
            x: {
              duration: 3.5,
              repeat: Infinity,
              ease: 'easeInOut'
            },
            scale: {
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut'
            },
            rotateZ: {
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut'
            }
          }}
          className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-wider"
        >
          표류
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-4"
        >
          <motion.p
            animate={{
              y: [0, -8, 0],
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="text-white text-sm sm:text-base lg:text-lg font-medium"
          >
            <LetterByLetterReveal text="당신만의 표류의 흔적을 남겨보세요" delay={1.2} />
          </motion.p>
          <p className="text-gray-400 text-sm font-medium">
            Artist: HELI
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <Link
            href="/intro"
            className="inline-block bg-white/10 hover:bg-white/20 border border-white/30 px-8 py-3 rounded-full text-white font-semibold transition-all duration-300 hover:scale-105"
          >
            입장하기 →
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
