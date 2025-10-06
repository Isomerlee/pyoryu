'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function CoverPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      <div className="w-[500px] h-[911px] bg-[#131e33] relative">
        {/* Decorative circles */}
        <div className="absolute top-[257px] left-[29px] w-[461px] h-[431px] flex">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-[285px] w-16 h-16 bg-[#d9d9d9] rounded-[32px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="ml-[200px] rotate-180 w-16 h-16 bg-[#d9d9d9] rounded-[32px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-[367px] ml-[69px] w-16 h-16 bg-[#d9d9d9] rounded-[32px]"
          />
        </div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute top-[180px] left-[58px] font-semibold text-[64px] text-white leading-[22px]"
        >
          표류
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute top-[248px] left-[58px] font-light text-2xl text-white leading-normal"
        >
          당신만의 표류의 흔적을 <br />
          남겨보세요
        </motion.p>

        {/* Metadata container */}
        <div className="absolute top-[33px] left-[60px] w-[393px] h-[845px]">
          {/* Header info */}
          <div className="absolute top-0 left-0 font-light text-white text-[11px] leading-[22px]">
            November
          </div>
          <div className="absolute top-0 left-[183px] font-light text-white text-[11px] text-center leading-[22px]">
            01
          </div>
          <div className="absolute top-0 left-[355px] font-light text-white text-[11px] text-right leading-[22px]">
            2025
          </div>

          {/* Footer info */}
          <div className="absolute top-[823px] left-px font-light text-white text-[11px] leading-[22px]">
            RUDIMENT
          </div>
          <div className="absolute top-[823px] left-[162px] font-light text-white text-[11px] text-center leading-[22px]">
            Artist: HELI
          </div>
          <div className="absolute top-[823px] left-[337px] font-light text-white text-[11px] text-right leading-[22px]">
            BEMORE
          </div>
        </div>

        {/* Enter button */}
        <Link href="/intro">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute top-[737px] left-[293px] w-[149px] h-[50px] cursor-pointer"
          >
            <div className="absolute top-px left-px w-[147px] h-[50px] bg-[#21304d] rounded-[18.25px]" />
            <div className="absolute top-3.5 left-3.5 w-[119px] h-[22px] flex items-center justify-center font-light text-base text-white text-center leading-[20.1px]">
              입장하기
            </div>
          </motion.div>
        </Link>
      </div>
    </div>
  )
}
