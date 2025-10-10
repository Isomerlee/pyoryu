'use client'

import { useState } from 'react'
import Link from 'next/link'
import LetterReveal from '@/components/animations/LetterReveal'
import RotatingCircles from '@/components/animations/RotatingCircles'

export default function CoverPage() {
  const [showSubtitle, setShowSubtitle] = useState(false)

  return (
    <div className="relative overflow-hidden" style={{
      width: '54.95vmin', // 500px 기준
      height: '100vmin', // 911px 기준
      background: '#131e33'
    }}>
      {/* Rotating decorative circles */}
      <RotatingCircles initialRotation={0} />

      {/* Main title - vmin 기반 위치 및 크기 */}
      <h1 className="absolute font-semibold text-white" style={{
        top: '19.76vmin', // 180px
        left: '6.37vmin', // 58px
        fontSize: '7.03vmin', // 64px
        lineHeight: '2.41vmin' // 22px
      }}>
        <LetterReveal
          text="표류"
          delay={300}
          speed={100}
          onComplete={() => setShowSubtitle(true)}
        />
      </h1>

      {/* Subtitle - vmin 기반 위치 및 크기 */}
      {showSubtitle && (
        <p className="absolute font-light text-white leading-normal" style={{
          top: '27.22vmin', // 248px
          left: '6.37vmin', // 58px
          fontSize: '2.64vmin' // 24px
        }}>
          <LetterReveal
            text="당신만의 표류의 흔적을
남겨보세요"
            delay={300}
            speed={30}
          />
        </p>
      )}

      {/* Metadata container - vmin 기반 */}
      <div className="absolute" style={{
        top: '3.62vmin', // 33px
        left: '6.59vmin', // 60px
        width: '43.14vmin', // 393px
        height: '92.76vmin' // 845px
      }}>
        {/* Header info - vmin 기반 폰트 및 위치 */}
        <div className="absolute top-0 left-0 font-light text-white" style={{
          fontSize: '1.21vmin', // 11px
          lineHeight: '2.41vmin' // 22px
        }}>
          November
        </div>
        <div className="absolute top-0 font-light text-white text-center" style={{
          left: '20.09vmin', // 183px
          fontSize: '1.21vmin', // 11px
          lineHeight: '2.41vmin' // 22px
        }}>
          01
        </div>
        <div className="absolute top-0 font-light text-white text-right" style={{
          left: '38.97vmin', // 355px
          fontSize: '1.21vmin', // 11px
          lineHeight: '2.41vmin' // 22px
        }}>
          2025
        </div>

        {/* Footer info - vmin 기반 폰트 및 위치 */}
        <div className="absolute font-light text-white" style={{
          top: '90.34vmin', // 823px
          left: '0.11vmin', // 1px
          fontSize: '1.21vmin', // 11px
          lineHeight: '2.41vmin' // 22px
        }}>
          RUDIMENT
        </div>
        <div className="absolute font-light text-white text-center" style={{
          top: '90.34vmin', // 823px
          left: '17.78vmin', // 162px
          fontSize: '1.21vmin', // 11px
          lineHeight: '2.41vmin' // 22px
        }}>
          Artist: HELI
        </div>
        <div className="absolute font-light text-white text-right" style={{
          top: '90.34vmin', // 823px
          left: '36.99vmin', // 337px
          fontSize: '1.21vmin', // 11px
          lineHeight: '2.41vmin' // 22px
        }}>
          BEMORE
        </div>
      </div>

      {/* Enter button - vmin 기반 위치 및 크기 */}
      <Link href="/intro">
        <div className="absolute cursor-pointer group" style={{
          top: '80.90vmin', // 737px
          left: '32.16vmin', // 293px
          width: '16.35vmin', // 149px
          height: '5.49vmin' // 50px
        }}>
          <div className="absolute transition-all duration-300 group-hover:scale-110 group-hover:brightness-125 group-active:scale-95" style={{
            top: '0.11vmin', // 1px
            left: '0.11vmin', // 1px
            width: '16.13vmin', // 147px
            height: '5.49vmin', // 50px
            background: '#21304d',
            borderRadius: '2vmin' // 18.25px
          }} />
          <div className="absolute flex items-center justify-center font-light text-white text-center" style={{
            top: '1.54vmin', // 14px
            left: '1.54vmin', // 14px
            width: '13.06vmin', // 119px
            height: '2.41vmin', // 22px
            fontSize: '1.76vmin', // 16px
            lineHeight: '2.21vmin' // 20.1px
          }}>
            입장하기
          </div>
        </div>
      </Link>
    </div>
  )
}
