'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function IntroPage() {
  const headerData = [
    { text: "November", align: "left", position: "left-0" },
    { text: "01", align: "center", position: "left-[183px]" },
    { text: "2025", align: "right", position: "left-[355px]" },
  ]

  const footerData = [
    { text: "RUDIMENT", align: "left", position: "left-px" },
    { text: "Artist: HELI", align: "center", position: "left-[162px]" },
    { text: "BEMORE", align: "right", position: "left-[337px]" },
  ]

  const decorativeCircles = [
    { top: "top-[367px]", left: "left-[397px]" },
    { top: "top-[285px]", left: "left-0" },
    { top: "top-0", left: "left-[264px]", rotate: "rotate-180" },
  ]

  return (
    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden">
      <div className="w-[500px] h-[911px] bg-[#141e33] relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-[129px] left-[-99px] w-[717px] h-[687px]" aria-hidden="true">
          {decorativeCircles.map((circle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className={`${circle.top} ${circle.left} ${circle.rotate || ""} absolute w-80 h-80 bg-[#d9d9d9] rounded-[160px]`}
            />
          ))}
        </div>

        {/* Header and Footer metadata */}
        <header className="absolute top-[33px] left-[60px] w-[393px] h-[845px]">
          <div className="absolute top-0 left-0 w-full h-[22px]">
            {headerData.map((item, index) => (
              <div
                key={index}
                className={`absolute top-0 ${item.position} font-light text-white text-[11px] ${item.align === "center" ? "text-center" : item.align === "right" ? "text-right" : ""} tracking-[0] leading-[22px] whitespace-nowrap`}
              >
                {item.text}
              </div>
            ))}
          </div>
          <div className="absolute top-[823px] left-0 w-full h-[22px]">
            {footerData.map((item, index) => (
              <div
                key={index}
                className={`absolute top-0 ${item.position} font-light text-white text-[11px] ${item.align === "center" ? "text-center" : item.align === "right" ? "text-right" : ""} tracking-[0] leading-[22px] whitespace-nowrap`}
              >
                {item.text}
              </div>
            ))}
          </div>
        </header>

        {/* Main content */}
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute top-48 left-[59px] w-[382px]"
        >
          <h1 className="font-semibold text-2xl leading-[22px] whitespace-nowrap text-white tracking-[0] mb-[51px]">
            표류 프로젝트에 오신 것을 환영합니다
          </h1>

          <p className="font-light text-base leading-[22px] text-white tracking-[0]">
            이곳에서 당신은 몇 개의 질문에 답하게 됩니다.
            <br />
            <br />각 답변은 고유한 좌표가 되어
            <br />
            당신만의 그래프를 그려나갈 것입니다.
            <br />
            <br />
            모든 참여자들의 흔적이 모여
            <br />
            거대한 성운을 이루게 됩니다.
          </p>
        </motion.main>

        {/* Start button */}
        <Link href="/survey">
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
              시작하기
            </div>
          </motion.div>
        </Link>
      </div>
    </div>
  )
}