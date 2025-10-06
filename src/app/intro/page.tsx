'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function IntroPage() {
  return (
    <div className="min-h-screen bg-[#19243c] flex items-center justify-center relative overflow-hidden">
      <div className="w-full max-w-[393px] h-screen max-h-[704px] relative mx-auto">
        {/* Decorative circles */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute top-[485px] left-[335px] w-[50px] h-[50px] bg-[#d9d9d9] rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="absolute top-[421px] left-[22px] w-[50px] h-[50px] bg-[#d9d9d9] rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute top-[196px] left-[230px] w-[50px] h-[50px] bg-[#d9d9d9] rounded-full rotate-180"
        />

        {/* Header info */}
        <div className="absolute top-8 left-10 font-light text-white text-[8px] leading-[22px]">
          November
        </div>
        <div className="absolute top-8 left-48 font-light text-white text-[8px] text-center leading-[22px]">
          01
        </div>
        <div className="absolute top-8 right-[27px] font-light text-white text-[8px] text-right leading-[22px]">
          2025
        </div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute top-[125px] left-[39px] font-semibold text-4xl text-white leading-[22px]"
        >
          표류
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute top-[169px] left-[39px] font-light text-xl text-white leading-[22px]"
        >
          당신만의 표류의 흔적을 남겨보세요
        </motion.p>

        {/* Enter button */}
        <Link href="/survey">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-[555px] left-[235px] w-[118px] h-10 bg-[#21304d] rounded-[20px] flex items-center justify-center cursor-pointer"
          >
            <span className="font-light text-base text-white text-center leading-[22px]">
              입장하기
            </span>
          </motion.div>
        </Link>

        {/* Footer info */}
        <div className="absolute bottom-[54px] left-10 font-light text-white text-[8px] leading-[22px]">
          RUDIMENT
        </div>
        <div className="absolute bottom-[54px] left-[177px] font-light text-white text-[8px] text-center leading-[22px]">
          Artist: HELI
        </div>
        <div className="absolute bottom-[54px] right-[27px] font-light text-white text-[8px] text-right leading-[22px]">
          BEMORE
        </div>
      </div>
    </div>
  )
}