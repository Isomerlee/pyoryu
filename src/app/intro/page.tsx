'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import LetterReveal from '@/components/animations/LetterReveal'
import RotatingCircles from '@/components/animations/RotatingCircles'

export default function IntroPage() {
  const [rotationOffset, setRotationOffset] = useState(0)

  useEffect(() => {
    // Get rotation from cover page (simulate continuous rotation)
    const coverDuration = 3000 // Approximate time user spent on cover page
    setRotationOffset((coverDuration / 60000) * 360)
  }, [])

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

  return (
    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden">
      <div className="w-[500px] h-[911px] bg-[#141e33] relative overflow-hidden">
        {/* Rotating decorative circles */}
        <RotatingCircles initialRotation={rotationOffset} />

        {/* Header and Footer metadata */}
        <header className="absolute top-[33px] left-[60px] w-[393px] h-[845px]">
          <div className="absolute top-0 left-0 w-full h-[22px]">
            {headerData.map((item, index) => (
              <div
                key={index}
                className={`absolute top-0 ${item.position} font-light text-white text-[11px] ${item.align === "center" ? "text-center" : item.align === "right" ? "text-right" : ""} tracking-[0] leading-[22px] whitespace-nowrap mix-blend-difference`}
              >
                {item.text}
              </div>
            ))}
          </div>
          <div className="absolute top-[823px] left-0 w-full h-[22px]">
            {footerData.map((item, index) => (
              <div
                key={index}
                className={`absolute top-0 ${item.position} font-light text-white text-[11px] ${item.align === "center" ? "text-center" : item.align === "right" ? "text-right" : ""} tracking-[0] leading-[22px] whitespace-nowrap mix-blend-difference`}
              >
                {item.text}
              </div>
            ))}
          </div>
        </header>

        {/* Main content */}
        <main className="absolute top-48 left-[59px] w-[382px]">
          <h1 className="font-semibold text-2xl leading-[22px] whitespace-pre-wrap text-white tracking-[0] mb-[51px] mix-blend-difference">
            <LetterReveal
              text="표류 프로젝트에
오신 것을 환영합니다"
              delay={300}
              speed={50}
            />
          </h1>

          <p className="font-light text-base leading-[22px] text-white tracking-[0] whitespace-pre-wrap mix-blend-difference">
            <LetterReveal
              text="이곳에서 당신은 몇 개의 질문에 답하게 됩니다.


각 답변은 고유한 좌표가 되어
당신만의 그래프를 그려나갈 것입니다.


모든 참여자들의 흔적이 모여
거대한 성운을 이루게 됩니다."
              delay={1500}
              speed={30}
            />
          </p>
        </main>

        {/* Start button */}
        <Link href="/survey">
          <div className="absolute top-[737px] left-[293px] w-[149px] h-[50px] cursor-pointer group">
            <div className="absolute top-px left-px w-[147px] h-[50px] bg-[#21304d] rounded-[18.25px] transition-all duration-300 group-hover:scale-110 group-hover:brightness-125 group-active:scale-95" />
            <div className="absolute top-3.5 left-3.5 w-[119px] h-[22px] flex items-center justify-center font-light text-base text-white text-center leading-[20.1px]">
              시작하기
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}