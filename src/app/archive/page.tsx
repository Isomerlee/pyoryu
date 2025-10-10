'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import NebulaCanvas from '@/components/canvas/NebulaCanvas'
import FloatingElements from '@/components/animations/FloatingElements'
import WaveBackground from '@/components/animations/WaveBackground'
import { useSurveyStore } from '@/store/survey'
import { Coordinate } from '@/types'

interface ArchiveData {
  coordinates: (Coordinate & { created_at: string; label?: string })[]
  total_points: number
  total_responses: number
}

export default function ArchivePage() {
  const [archiveData, setArchiveData] = useState<ArchiveData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const { reset } = useSurveyStore()

  useEffect(() => {
    const fetchArchiveData = async () => {
      try {
        const response = await fetch('/api/archive')
        if (!response.ok) {
          throw new Error('Failed to fetch archive data')
        }
        const data = await response.json()
        setArchiveData(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setIsLoading(false)
      }
    }

    fetchArchiveData()
  }, [])

  if (isLoading) {
    return (
      <div className="relative overflow-hidden" style={{
        width: '54.95vmin', // 500px
        height: '100vmin', // 911px
        background: '#141e33'
      }}>
        <div className="flex items-center justify-center h-full">
          <div className="text-white text-center">
            <motion.p
              animate={{
                y: [0, -8, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="font-light"
              style={{ fontSize: '1.76vmin' }} // 16px
            >
              표류의 흔적들을 불러오는 중...
            </motion.p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="relative overflow-hidden" style={{
        width: '54.95vmin', // 500px
        height: '100vmin', // 911px
        background: '#141e33'
      }}>
        <div className="flex items-center justify-center h-full">
          <div className="text-white text-center" style={{
            paddingLeft: '6.59vmin', // 48px (px-12)
            paddingRight: '6.59vmin'
          }}>
            <p className="text-red-400 font-semibold" style={{
              fontSize: '1.76vmin', // 16px
              marginBottom: '2.20vmin' // 16px
            }}>데이터를 불러올 수 없습니다</p>
            <p className="text-white/60 font-light" style={{
              fontSize: '1.54vmin', // 14px
              marginBottom: '2.20vmin' // 16px
            }}>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="text-white font-light transition-all duration-300 hover:scale-110 hover:brightness-125 active:scale-95 mx-auto block"
              style={{
                width: '16.35vmin', // 149px
                height: '5.49vmin', // 50px
                background: '#21304d',
                borderRadius: '2vmin', // 18.25px
                fontSize: '1.76vmin' // 16px
              }}
            >
              다시 시도
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden" style={{
      width: '54.95vmin', // 500px
      height: '100vmin', // 911px
      background: '#141e33'
    }}>
      <div className="flex flex-col items-center justify-center relative overflow-hidden h-full">
        <WaveBackground />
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
              marginBottom: '2.20vmin' // 16px (space-y-4)
            }}>표류 아카이브</h2>
            <p className="text-white font-light" style={{
              fontSize: '1.76vmin', // 16px
              marginBottom: '2.20vmin' // 16px
            }}>
              모든 방문자들이 남긴 표류의 흔적입니다
            </p>

            {archiveData && (
              <div className="flex justify-center text-white/60 font-light" style={{
                fontSize: '1.54vmin', // 14px
                gap: '4.40vmin', // 32px (space-x-8)
                marginBottom: '2.20vmin' // 16px
              }}>
                <span>{archiveData.total_responses}명의 참여자</span>
                <span>{archiveData.total_points}개의 좌표</span>
              </div>
            )}

            <p className="text-white/60 font-light" style={{
              fontSize: '1.54vmin' // 14px
            }}>
              실시간 성운 시각화 각 점은<br />한 사람의 선택을 나타냅니다
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full relative flex items-center justify-center"
            style={{
              height: '41.17vmin', // 375px
              marginBottom: '4.40vmin', // 32px
              paddingLeft: '2.20vmin', // 16px (px-4)
              paddingRight: '2.20vmin'
            }}
          >
            {archiveData?.coordinates && archiveData.coordinates.length > 0 ? (
              <div className="w-full h-full">
                <NebulaCanvas
                  coordinates={archiveData.coordinates}
                  className=""
                />
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center text-white/60">
                  <p className="font-light" style={{
                    fontSize: '1.76vmin', // 16px
                    marginBottom: '1.10vmin' // 8px
                  }}>아직 데이터가 없습니다</p>
                  <p className="font-light" style={{
                    fontSize: '1.54vmin' // 14px
                  }}>첫 번째 참여자가 되어보세요</p>
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <button
              onClick={() => {
                reset()
                router.push('/')
              }}
              className="text-white font-light transition-all duration-300 hover:scale-110 hover:brightness-125 active:scale-95 mx-auto block"
              style={{
                width: '34.58vmin', // 315px
                height: '5.49vmin', // 50px
                background: '#21304d',
                borderRadius: '2vmin', // 18.25px
                fontSize: '1.76vmin' // 16px
              }}
            >
              ← 처음으로 돌아가기
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
