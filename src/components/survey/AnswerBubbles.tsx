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

  // Center first button when questions change
  useEffect(() => {
    if (scrollContainerRef.current && answers.length > 0) {
      const container = scrollContainerRef.current
      const firstButton = buttonRefs.current[answers[0].id]

      if (firstButton) {
        const containerWidth = container.offsetWidth
        const buttonLeft = firstButton.offsetLeft
        const buttonWidth = firstButton.offsetWidth

        // Calculate scroll position to center the first button
        const scrollPosition = buttonLeft - (containerWidth / 2) + (buttonWidth / 2)

        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        })
      }
    }
  }, [answers])

  // Center selected button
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
    // Toggle selection - if same answer is clicked, deselect it
    if (selectedAnswerId === answer.id) {
      onSelect(null as any)
    } else {
      onSelect(answer)
    }
  }

  return (
    <div className="w-full relative z-20">
      {/* Horizontal scrollable container */}
      <div
        ref={scrollContainerRef}
        className="overflow-x-auto overflow-y-visible pt-6 pb-4 snap-x snap-mandatory scrollbar-hide"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        <div className="flex space-x-6 pl-[max(16px,4vw)] pr-[calc(50vw+16px)]">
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
    </div>
  )
}