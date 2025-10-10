'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSurveyStore } from '@/store/survey'
import { getQuestionByIndex, getTotalQuestions } from '@/lib/survey-data'
import { Answer } from '@/types'
import CanvasGraph from '@/components/canvas/CanvasGraph'
import QuestionCard from '@/components/survey/QuestionCard'
import AnswerBubbles from '@/components/survey/AnswerBubbles'
import FlowButton from '@/components/survey/FlowButton'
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
    setSelectedAnswer(answer)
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
    <div className="relative overflow-hidden" style={{
      width: '54.95vmin', // 500px
      height: '100vmin', // 911px
      background: '#131e33'
    }}>
      <FloatingElements />

      {/* Content - vmin 기반 레이아웃 */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Question Section - vmin 기반 간격 */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full" style={{
            paddingLeft: '4.40vmin', // 32px (px-8)
            paddingRight: '4.40vmin'
          }}>
            <QuestionCard
              question={currentQuestion.text}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={totalQuestions}
            />
          </div>
        </div>

        {/* Coordinate Visualization Area - vmin 기반 높이 */}
        <div className="w-full relative z-10" style={{
          height: '41.17vmin', // 375px
          marginBottom: '6.59vmin' // 48px (mb-12)
        }}>
          <CanvasGraph
            coordinates={coordinates}
            animateNewPoint={isAnimating}
            className=""
          />
        </div>

        {/* Answer Section - vmin 기반 패딩 */}
        <div className="relative z-20" style={{
          paddingBottom: '17.58vmin' // 128px (pb-32)
        }}>
          <AnswerBubbles
            answers={currentQuestion.answers}
            selectedAnswerId={selectedAnswer?.id || null}
            onSelect={handleAnswerSelect}
          />
        </div>
      </div>

      {/* Flow Button */}
      <FlowButton
        onClick={handleFlow}
        disabled={!selectedAnswer}
        isLoading={isAnimating}
      >
        흘러가기 →
      </FlowButton>
    </div>
  )
}
