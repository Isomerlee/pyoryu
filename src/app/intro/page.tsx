'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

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
            duration: 0.05,
            delay: delay + index * 0.02
          }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  )
}

export default function IntroPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-[500px] h-[911px] bg-[#0C1C3C] flex flex-col items-center justify-center relative">
        <div className="w-full text-center text-white space-y-8 px-12">
          <div className="space-y-6">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-[38px] font-semibold leading-tight"
            >표류 프로젝트에<br />오신 것을 환영합니다</motion.h2>

            <div className="text-white space-y-5 text-[20px] leading-relaxed font-medium">
              <p>
                <LetterByLetterReveal text="이곳에서 당신은 몇 개의 질문에 답하게 됩니다." delay={0.8} />
              </p>
              <p>
                <LetterByLetterReveal text="각 답변은 고유한 좌표가 되어" delay={1.6} />
                <br />
                <LetterByLetterReveal text="당신만의 그래프를 그려나갈 것입니다." delay={2.15} />
              </p>
              <p>
                <LetterByLetterReveal text="모든 참여자들의 흔적이 모여" delay={2.95} />
                <br />
                <LetterByLetterReveal text="거대한 성운을 이루게 됩니다." delay={3.5} />
              </p>
            </div>
          </div>

          <Link
            href="/survey"
            className="inline-block bg-white/10 hover:bg-white/20 border border-white/30 px-10 py-4 rounded-full text-white text-[18px] font-semibold transition-all duration-300 hover:scale-105"
          >
            시작하기 →
          </Link>
        </div>
      </div>
    </div>
  )
}