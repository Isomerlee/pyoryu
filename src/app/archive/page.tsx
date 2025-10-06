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
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-[500px] h-[911px] bg-[#0C1C3C] flex items-center justify-center">
          <div className="text-white text-center space-y-4">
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
              className="font-semibold text-[22px]"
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
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-[500px] h-[911px] bg-[#0C1C3C] flex items-center justify-center">
          <div className="text-white text-center space-y-4">
            <p className="text-red-400 font-semibold text-[20px]">데이터를 불러올 수 없습니다</p>
            <p className="text-gray-400 font-medium text-[16px]">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-white/10 border border-white/30 rounded-full hover:bg-white/20 transition-colors font-semibold text-[18px]"
            >
              다시 시도
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      <div className="w-[500px] h-[911px] bg-[#0C1C3C] flex flex-col items-center justify-center relative overflow-hidden">
        <WaveBackground />
        <FloatingElements />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full text-center text-white space-y-8 relative z-10 px-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <h2 className="text-[38px] font-semibold">표류 아카이브</h2>
            <p className="text-white text-[20px] font-medium">
              모든 방문자들이 남긴 표류의 흔적입니다
            </p>

            {archiveData && (
              <div className="flex justify-center space-x-8 text-[16px] text-gray-400 font-medium">
                <span>{archiveData.total_responses}명의 참여자</span>
                <span>{archiveData.total_points}개의 좌표</span>
              </div>
            )}

            <p className="text-gray-400 text-[16px] font-medium">
              실시간 성운 시각화 각 점은<br />한 사람의 선택을 나타냅니다
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full h-[375px] relative"
          >
            {archiveData?.coordinates && archiveData.coordinates.length > 0 ? (
              <NebulaCanvas
                coordinates={archiveData.coordinates}
                className=""
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center text-gray-400">
                  <p className="text-[22px] mb-2 font-semibold">아직 데이터가 없습니다</p>
                  <p className="text-[16px] font-medium">첫 번째 참여자가 되어보세요</p>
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
              className="inline-block px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 rounded-full text-white text-[18px] font-semibold transition-all duration-300 hover:scale-105"
            >
              ← 처음으로 돌아가기
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}