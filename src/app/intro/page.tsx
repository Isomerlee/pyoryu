'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function IntroPage() {
  return (
    <div className="min-h-screen bg-[#0C1C3C] flex flex-col items-center justify-center">
      <div className="w-full text-center text-white space-y-8 px-4">
        <div className="space-y-6">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            animate={{
              opacity: 1,
              x: 0,
              y: [0, -3, 0]
            }}
            transition={{
              duration: 0.8,
              y: {
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }
            }}
            className="text-3xl font-semibold"
          >표류 프로젝트에<br />오신 것을 환영합니다</motion.h2>

          <div className="text-white space-y-4 text-base leading-relaxed font-medium">
            <p>
              이곳에서 당신은 몇 개의 질문에 답하게 됩니다.
            </p>
            <p>
              각 답변은 고유한 좌표가 되어<br />당신만의 그래프를 그려나갈 것입니다.
            </p>
            <p>
              모든 참여자들의 흔적이 모여<br />거대한 성운을 이루게 됩니다.
            </p>
          </div>
        </div>

        <Link
          href="/survey"
          className="inline-block bg-white/10 hover:bg-white/20 border border-white/30 px-8 py-3 rounded-full text-white font-semibold transition-all duration-300 hover:scale-105"
        >
          시작하기 →
        </Link>
      </div>
    </div>
  )
}