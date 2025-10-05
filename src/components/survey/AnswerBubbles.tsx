'use client'

import { useRef, useEffect } from 'react'
import { Answer } from '@/types'

interface AnswerBubblesProps {
  answers: Answer[]
  selectedAnswerId: string | null
  onSelect: (answer: Answer) => void
}

export default function AnswerBubbles({ answers, selectedAnswerId, onSelect }: AnswerBubblesProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({})

  useEffect(() => {
    if (selectedAnswerId && scrollContainerRef.current && buttonRefs.current[selectedAnswerId]) {
      const container = scrollContainerRef.current
      const button = buttonRefs.current[selectedAnswerId]

      if (button) {
        const containerWidth = container.offsetWidth
        const buttonLeft = button.offsetLeft
        const buttonWidth = button.offsetWidth

        // Calculate scroll position to center the button
        const scrollPosition = buttonLeft - (containerWidth / 2) + (buttonWidth / 2)

        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        })
      }
    }
  }, [selectedAnswerId])

  const handleSelect = (answer: Answer) => {
    onSelect(answer)
  }

  return (
    <div className="w-full relative z-20">
      {/* Horizontal scrollable container */}
      <div
        ref={scrollContainerRef}
        className="overflow-x-auto overflow-y-visible pt-6 pb-4 snap-x snap-mandatory"
      >
        <div className="flex space-x-6 px-[max(16px,4vw)] pr-[max(calc(50vw-140px),16px)]">
          {answers.map((answer, index) => {
            const isSelected = selectedAnswerId === answer.id

            return (
              <button
                key={answer.id}
                ref={(el) => { buttonRefs.current[answer.id] = el }}
                onClick={() => handleSelect(answer)}
                className={`
                  flex-shrink-0 px-8 py-6 rounded-full border-2 transition-all duration-300
                  w-[min(280px,75vw)] text-center font-semibold snap-center transform
                  ${
                    isSelected
                      ? 'bg-white/20 border-white text-white scale-105'
                      : 'bg-gray-800/50 border-gray-600/50 text-gray-300 hover:bg-gray-700/50 hover:border-gray-500/50'
                  }
                  active:scale-95
                `}
              >
                {answer.text}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selection hint */}
      <div className="text-center text-gray-400 text-sm mt-2 font-medium">
        {selectedAnswerId ? '선택됨 • 아래 버튼을 눌러 계속하세요' : '답변을 선택해주세요'}
      </div>
    </div>
  )
}