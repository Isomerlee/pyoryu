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
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-wider inline-flex">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: [0, -8, 5, -3, 0],
              x: [0, -4, 2, -1, 0],
              rotateX: [0, 10, -5, 3, 0],
              rotateY: [0, -8, 4, -2, 0],
              rotateZ: [0, 3, -2, 1, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.2 },
              y: { duration: 1.2, delay: 0.2 },
              y: {
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.8
              },
              x: {
                duration: 3.8,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.8
              },
              rotateX: {
                duration: 5.2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.8
              },
              rotateY: {
                duration: 4.8,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.8
              },
              rotateZ: {
                duration: 6.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.8
              }
            }}
            style={{
              display: 'inline-block',
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            표
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: [0, 6, -7, 4, 0],
              x: [0, 3, -4, 2, 0],
              rotateX: [0, -8, 6, -3, 0],
              rotateY: [0, 10, -6, 3, 0],
              rotateZ: [0, -4, 3, -1, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.3 },
              y: { duration: 1.2, delay: 0.3 },
              y: {
                duration: 5.0,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.9
              },
              x: {
                duration: 4.2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.9
              },
              rotateX: {
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.9
              },
              rotateY: {
                duration: 5.5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.9
              },
              rotateZ: {
                duration: 6.0,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.9
              }
            }}
            style={{
              display: 'inline-block',
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            류
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-4"
        >
          <p className="text-white text-sm sm:text-base lg:text-lg font-medium">
            <LetterByLetterReveal text="당신만의 표류의 흔적을 남겨보세요" delay={1.2} />
          </p>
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
