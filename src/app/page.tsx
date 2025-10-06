'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function CoverPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      <div className="w-[500px] h-[911px] bg-[#19243c] relative">
        {/* Decorative circles */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute top-[627.77px] left-[426.2px] w-[63.6px] h-[63.6px] bg-[#d9d9d9] rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute top-[544.78px] left-[28px] w-[63.6px] h-[63.6px] bg-[#d9d9d9] rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute top-[253.64px] left-[292.6px] w-[63.6px] h-[63.6px] bg-[#d9d9d9] rounded-full rotate-180"
        />

        {/* Header info */}
        <div className="absolute top-[41.45px] left-[50.9px] font-light text-white text-[10px] leading-[22px]">
          November
        </div>
        <div className="absolute top-[41.45px] left-1/2 -translate-x-1/2 font-light text-white text-[10px] text-center leading-[22px]">
          01
        </div>
        <div className="absolute top-[41.45px] right-[34.35px] font-light text-white text-[10px] text-right leading-[22px]">
          2025
        </div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute top-[161.86px] left-[49.6px] font-semibold text-[51px] text-white leading-[22px]"
        >
          표류
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute top-[218.73px] left-[49.6px] font-light text-[25px] text-white leading-[28px]"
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
            className="absolute top-[718.27px] right-[50.9px] w-[150.15px] h-[51.75px] bg-[#21304d] rounded-[26px] flex items-center justify-center cursor-pointer"
          >
            <span className="font-light text-[20px] text-white text-center leading-[22px]">
              입장하기
            </span>
          </motion.div>
        </Link>

        {/* Footer info */}
        <div className="absolute bottom-[69.88px] left-[50.9px] font-light text-white text-[10px] leading-[22px]">
          RUDIMENT
        </div>
        <div className="absolute bottom-[69.88px] left-1/2 -translate-x-1/2 font-light text-white text-[10px] text-center leading-[22px]">
          Artist: HELI
        </div>
        <div className="absolute bottom-[69.88px] right-[34.35px] font-light text-white text-[10px] text-right leading-[22px]">
          BEMORE
        </div>
      </div>
    </div>
  )
}
