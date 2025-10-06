'use client'

import { useState } from 'react'
import Link from 'next/link'
import LetterReveal from '@/components/animations/LetterReveal'
import RotatingCircles from '@/components/animations/RotatingCircles'

export default function CoverPage() {
  const [showSubtitle, setShowSubtitle] = useState(false)

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      <div className="w-[500px] h-[911px] bg-[#131e33] relative">
        {/* Rotating decorative circles */}
        <RotatingCircles initialRotation={0} />

        {/* Main title */}
        <h1 className="absolute top-[180px] left-[58px] font-semibold text-[64px] text-white leading-[22px] mix-blend-difference">
          <LetterReveal
            text="표류"
            delay={300}
            speed={100}
            onComplete={() => setShowSubtitle(true)}
          />
        </h1>

        {/* Subtitle */}
        {showSubtitle && (
          <p className="absolute top-[248px] left-[58px] font-light text-2xl text-white leading-normal mix-blend-difference">
            <LetterReveal
              text="당신만의 표류의 흔적을
남겨보세요"
              delay={300}
              speed={30}
            />
          </p>
        )}

        {/* Metadata container */}
        <div className="absolute top-[33px] left-[60px] w-[393px] h-[845px]">
          {/* Header info */}
          <div className="absolute top-0 left-0 font-light text-white text-[11px] leading-[22px] mix-blend-difference">
            November
          </div>
          <div className="absolute top-0 left-[183px] font-light text-white text-[11px] text-center leading-[22px] mix-blend-difference">
            01
          </div>
          <div className="absolute top-0 left-[355px] font-light text-white text-[11px] text-right leading-[22px] mix-blend-difference">
            2025
          </div>

          {/* Footer info */}
          <div className="absolute top-[823px] left-px font-light text-white text-[11px] leading-[22px] mix-blend-difference">
            RUDIMENT
          </div>
          <div className="absolute top-[823px] left-[162px] font-light text-white text-[11px] text-center leading-[22px] mix-blend-difference">
            Artist: HELI
          </div>
          <div className="absolute top-[823px] left-[337px] font-light text-white text-[11px] text-right leading-[22px] mix-blend-difference">
            BEMORE
          </div>
        </div>

        {/* Enter button */}
        <Link href="/intro">
          <div className="absolute top-[737px] left-[293px] w-[149px] h-[50px] cursor-pointer group">
            <div className="absolute top-px left-px w-[147px] h-[50px] bg-[#21304d] rounded-[18.25px] transition-all duration-300 group-hover:scale-110 group-hover:brightness-125 group-active:scale-95" />
            <div className="absolute top-3.5 left-3.5 w-[119px] h-[22px] flex items-center justify-center font-light text-base text-white text-center leading-[20.1px]">
              입장하기
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
