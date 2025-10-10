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
    { text: "November", align: "left", position: "0vmin" },
    { text: "01", align: "center", position: "20.09vmin" }, // 183px
    { text: "2025", align: "right", position: "38.97vmin" }, // 355px
  ]

  const footerData = [
    { text: "RUDIMENT", align: "left", position: "0.11vmin" }, // 1px
    { text: "Artist: HELI", align: "center", position: "17.78vmin" }, // 162px
    { text: "BEMORE", align: "right", position: "36.99vmin" }, // 337px
  ]

  return (
    <div className="relative overflow-hidden" style={{
      width: '54.95vmin', // 500px
      height: '100vmin', // 911px
      background: '#141e33'
    }}>
      {/* Rotating decorative circles */}
      <RotatingCircles initialRotation={rotationOffset} />

      {/* Header and Footer metadata - vmin 기반 */}
      <header className="absolute" style={{
        top: '3.62vmin', // 33px
        left: '6.59vmin', // 60px
        width: '43.14vmin', // 393px
        height: '92.76vmin' // 845px
      }}>
        <div className="absolute top-0 left-0 w-full" style={{ height: '2.41vmin' }}>
          {headerData.map((item, index) => (
            <div
              key={index}
              className={`absolute top-0 font-light text-white ${item.align === "center" ? "text-center" : item.align === "right" ? "text-right" : ""} tracking-[0] whitespace-nowrap`}
              style={{
                left: item.position,
                fontSize: '1.21vmin', // 11px
                lineHeight: '2.41vmin' // 22px
              }}
            >
              {item.text}
            </div>
          ))}
        </div>
        <div className="absolute left-0 w-full" style={{
          top: '90.34vmin', // 823px
          height: '2.41vmin' // 22px
        }}>
          {footerData.map((item, index) => (
            <div
              key={index}
              className={`absolute top-0 font-light text-white ${item.align === "center" ? "text-center" : item.align === "right" ? "text-right" : ""} tracking-[0] whitespace-nowrap`}
              style={{
                left: item.position,
                fontSize: '1.21vmin', // 11px
                lineHeight: '2.41vmin' // 22px
              }}
            >
              {item.text}
            </div>
          ))}
        </div>
      </header>

      {/* Main content - vmin 기반 */}
      <main className="absolute" style={{
        top: '21vmin', // 192px (top-48 = 192px)
        left: '6.48vmin', // 59px
        width: '41.95vmin' // 382px
      }}>
        <h1 className="font-semibold whitespace-nowrap text-white tracking-[0]" style={{
          fontSize: '2.64vmin', // 24px
          lineHeight: '2.41vmin', // 22px
          marginBottom: '5.60vmin' // 51px
        }}>
          <LetterReveal
            text="표류 프로젝트에 오신 것을 환영합니다"
            delay={300}
            speed={50}
          />
        </h1>

        <p className="font-light text-white tracking-[0]" style={{
          fontSize: '1.76vmin', // 16px
          lineHeight: '2.41vmin' // 22px
        }}>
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

      {/* Start button - vmin 기반 */}
      <Link href="/survey">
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
            시작하기
          </div>
        </div>
      </Link>
    </div>
  )
}
