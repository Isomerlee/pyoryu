'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function CoverPage() {
  return (
    <div className="min-h-screen bg-[#19243c] flex items-center justify-center relative overflow-hidden px-4">
      <div className="w-full max-w-[393px] aspect-[9/16] relative">
        {/* Decorative circles */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute top-[68.89%] left-[85.24%] w-[12.72%] aspect-square bg-[#d9d9d9] rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute top-[59.8%] left-[5.6%] w-[12.72%] aspect-square bg-[#d9d9d9] rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute top-[27.84%] left-[58.52%] w-[12.72%] aspect-square bg-[#d9d9d9] rounded-full rotate-180"
        />

        {/* Header info */}
        <div className="absolute top-[4.55%] left-[10.18%] font-light text-white text-[8px] leading-[22px]">
          November
        </div>
        <div className="absolute top-[4.55%] left-1/2 -translate-x-1/2 font-light text-white text-[8px] text-center leading-[22px]">
          01
        </div>
        <div className="absolute top-[4.55%] right-[6.87%] font-light text-white text-[8px] text-right leading-[22px]">
          2025
        </div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute top-[17.76%] left-[9.92%] font-semibold text-4xl text-white leading-[22px]"
        >
          표류
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute top-[24.01%] left-[9.92%] font-light text-xl text-white leading-[22px]"
        >
          당신만의 표류의 흔적을 남겨보세요
        </motion.p>

        {/* Enter button */}
        <Link href="/intro">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-[78.84%] right-[10.18%] w-[30.03%] h-[5.68%] bg-[#21304d] rounded-[20px] flex items-center justify-center cursor-pointer"
          >
            <span className="font-light text-base text-white text-center leading-[22px]">
              입장하기
            </span>
          </motion.div>
        </Link>

        {/* Footer info */}
        <div className="absolute bottom-[7.67%] left-[10.18%] font-light text-white text-[8px] leading-[22px]">
          RUDIMENT
        </div>
        <div className="absolute bottom-[7.67%] left-1/2 -translate-x-1/2 font-light text-white text-[8px] text-center leading-[22px]">
          Artist: HELI
        </div>
        <div className="absolute bottom-[7.67%] right-[6.87%] font-light text-white text-[8px] text-right leading-[22px]">
          BEMORE
        </div>
      </div>
    </div>
  )
}
