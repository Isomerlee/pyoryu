'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useSurveyStore } from '@/store/survey'
import { getQuestionByIndex, getTotalQuestions } from '@/lib/survey-data'
import { Answer } from '@/types'
import CanvasGraph from '@/components/canvas/CanvasGraph'
import FloatingElements from '@/components/animations/FloatingElements'

export default function SurveyPage() {
  const router = useRouter()
  const {
    currentQuestionIndex,
    coordinates,
    addResponse,
    addCoordinate,
    nextQuestion,
    complete
  } = useSurveyStore()

  const [selectedAnswer, setSelectedAnswer] = useState<Answer | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const currentQuestion = getQuestionByIndex(currentQuestionIndex)
  const totalQuestions = getTotalQuestions()

  // Reset selected answer when question changes
  useEffect(() => {
    setSelectedAnswer(null)
  }, [currentQuestionIndex])

  if (!currentQuestion) {
    router.push('/result')
    return null
  }

  const handleAnswerSelect = (answer: Answer) => {
    // Toggle selection - deselect if same answer clicked
    if (selectedAnswer?.id === answer.id) {
      setSelectedAnswer(null)
      return
    }

    setSelectedAnswer(answer)

    // Scroll to center the selected button
    const answerIndex = currentQuestion.answers.findIndex(a => a.id === answer.id)
    if (scrollContainerRef.current && answerIndex !== -1) {
      const buttonWidth = 315
      const gap = 16 // gap-4 = 16px
      const containerWidth = scrollContainerRef.current.offsetWidth
      const targetScrollLeft = (buttonWidth + gap) * answerIndex - (containerWidth - buttonWidth) / 2

      scrollContainerRef.current.scrollTo({
        left: targetScrollLeft,
        behavior: 'smooth'
      })
    }
  }

  const handleFlow = async () => {
    if (!selectedAnswer) return

    setIsAnimating(true)

    // Add response to store
    addResponse(currentQuestion.id, selectedAnswer.id, selectedAnswer.text, selectedAnswer.coordinates)
    addCoordinate(selectedAnswer.coordinates)

    // Wait for animation with automatic progression
    setTimeout(() => {
      handleAnimationComplete()
    }, 1000) // 1 second animation time
  }

  const handleAnimationComplete = () => {
    setIsAnimating(false)

    // Check if this was the last question
    if (currentQuestionIndex >= totalQuestions - 1) {
      complete()
      setTimeout(() => {
        router.push('/result')
      }, 1000)
    } else {
      nextQuestion()
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      <div className="w-[500px] h-[911px] bg-[#141e33] relative overflow-hidden">
        <FloatingElements />

        {/* Question Section */}
        <h1 className="absolute top-[152px] left-1/2 -translate-x-1/2 font-semibold text-2xl leading-[32px] text-white text-center tracking-[0] max-w-[400px] px-4">
          {currentQuestion.text}
        </h1>

        {/* Progress indicator - Background line */}
        <div className="absolute top-[213px] left-[60px] w-[380px] h-px">
          <svg width="380" height="1" viewBox="0 0 380 1" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="0.5" x2="380" y2="0.5" stroke="white" strokeOpacity="0.3" />
          </svg>
        </div>

        {/* Progress indicator - Active line */}
        <div
          className="absolute top-[211px] left-[60px] transition-all duration-500 ease-out"
          style={{ width: `${(currentQuestionIndex / Math.max(totalQuestions - 1, 1)) * 380}px` }}
        >
          <div className="h-[3px] bg-white" style={{ width: '100%' }} />
        </div>

        {/* Coordinate Visualization Area */}
        <div className="absolute top-[250px] left-0 w-full h-[400px]">
          <CanvasGraph
            coordinates={coordinates}
            animateNewPoint={isAnimating}
            className=""
          />
        </div>

        {/* Answer Section - Horizontal scrollable */}
        <div
          ref={scrollContainerRef}
          className="absolute top-[697px] left-0 w-full h-[79px] overflow-x-auto overflow-y-hidden scrollbar-hide"
        >
          <div className="flex gap-4 px-[93px] h-full">
            {currentQuestion.answers.map((answer, index) => (
              <button
                key={answer.id}
                onClick={() => handleAnswerSelect(answer)}
                className={`flex-shrink-0 w-[315px] h-[79px] bg-[#182239] rounded-[40px] border-[0.5px] border-solid transition-all duration-200 ${
                  selectedAnswer?.id === answer.id
                    ? 'border-white scale-105'
                    : 'border-white/50'
                } hover:scale-110`}
                style={{
                  marginLeft: index === 0 ? '0' : undefined
                }}
                aria-label={`${answer.text} 선택`}
              >
                <span className="w-full h-full flex items-center justify-center font-medium text-2xl leading-[20.1px] text-white text-center tracking-[0]">
                  {answer.text}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Flow Button - Only show when answer selected */}
        {selectedAnswer && (
          <button
            onClick={handleFlow}
            disabled={isAnimating}
            className="absolute top-[821px] left-[293px] w-[149px] h-[50px] disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="흘러가기"
          >
            <div className="w-[147px] h-[50px] bg-[#21304d] rounded-[18.25px] absolute top-0 left-0 transition-transform hover:scale-110 active:scale-95" />
            <span className="absolute top-3.5 left-3.5 w-[119px] h-[22px] font-light text-base leading-[20.1px] whitespace-nowrap flex items-center justify-center text-white text-center tracking-[0]">
              {isAnimating ? '처리중...' : '흘러가기'}
            </span>
          </button>
        )}
      </div>
    </div>
  )
}