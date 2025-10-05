'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import FloatingElements from '@/components/animations/FloatingElements'
import WaveBackground from '@/components/animations/WaveBackground'

export default function CoverPage() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
      <WaveBackground />
      <FloatingElements />

      <div className="w-full text-center text-white space-y-8 relative z-10 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotateZ: [0, 1, -1, 0]
          }}
          transition={{
            duration: 1.2,
            delay: 0.2,
            rotateZ: {
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut'
            }
          }}
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-wider"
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
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="text-white text-sm sm:text-base lg:text-lg font-medium"
          >
            당신만의 표류의 흔적을 남겨보세요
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
