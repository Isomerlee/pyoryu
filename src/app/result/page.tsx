'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useSurveyStore } from '@/store/survey'
import CanvasGraph from '@/components/canvas/CanvasGraph'
import FloatingElements from '@/components/animations/FloatingElements'

export default function ResultPage() {
  const router = useRouter()
  const { coordinates, responses, isComplete } = useSurveyStore()
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    // Redirect to survey if not completed
    if (!isComplete || coordinates.length === 0) {
      router.push('/survey')
      return
    }

    // Save responses to server
    const saveResponses = async () => {
      if (isSaved) return

      try {
        const response = await fetch('/api/responses', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            responses,
            coordinates
          })
        })

        if (response.ok) {
          setIsSaved(true)
        } else {
          console.error('Failed to save responses')
        }
      } catch (error) {
        console.error('Error saving responses:', error)
      }
    }

    saveResponses()
  }, [isComplete, coordinates, responses, isSaved, router])

  if (!isComplete || coordinates.length === 0) {
    return null
  }

  const handleSaveTrace = () => {
    // TODO: Implement canvas to image conversion
    const canvas = document.querySelector('canvas')
    if (canvas) {
      const link = document.createElement('a')
      link.download = 'my-drift-trace.png'
      link.href = canvas.toDataURL()
      link.click()
    }
  }

  return (
    <div className="relative overflow-hidden" style={{
      width: '54.95vmin', // 500px
      height: '100vmin', // 911px
      background: '#141e33'
    }}>
      <div className="flex flex-col items-center justify-center relative overflow-hidden h-full">
        <FloatingElements />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full text-center text-white relative z-10"
          style={{
            paddingLeft: '6.59vmin', // 48px (px-12)
            paddingRight: '6.59vmin'
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              marginBottom: '4.40vmin' // 32px (space-y-8)
            }}
          >
            <h2 className="font-semibold" style={{
              fontSize: '2.64vmin', // 24px
              marginBottom: '1.10vmin' // 8px (space-y-2)
            }}>
              당신의 표류의 흔적입니다
            </h2>
            <p className="text-white/60 font-light" style={{
              fontSize: '1.76vmin' // 16px
            }}>
              {coordinates.length}개의 점이 연결되었습니다
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full mx-auto relative"
            style={{
              marginBottom: '4.40vmin' // 32px (space-y-8)
            }}
          >
            <div className="relative aspect-square">
              <CanvasGraph
                coordinates={coordinates}
                className=""
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{
              marginBottom: '2.20vmin' // 16px (space-y-4)
            }}
          >
            <button
              onClick={handleSaveTrace}
              className="text-white font-light transition-transform hover:scale-110 active:scale-95 mx-auto block"
              style={{
                width: '34.58vmin', // 315px
                height: '5.49vmin', // 50px
                background: '#21304d',
                borderRadius: '2vmin', // 18.25px
                fontSize: '1.76vmin' // 16px
              }}
            >
              나의 흔적 저장하기
            </button>

            <Link
              href="/archive"
              className="text-white font-light transition-transform hover:scale-110 active:scale-95 mx-auto flex items-center justify-center"
              style={{
                width: '34.58vmin', // 315px
                height: '5.49vmin', // 50px
                background: '#21304d',
                borderRadius: '2vmin', // 18.25px
                fontSize: '1.76vmin', // 16px
                marginTop: '2.20vmin' // 16px
              }}
            >
              다른 이들의 흔적 보기
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
