import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const bootLines = [
  '> INITIALIZING SYSTEM...',
  '> LOADING NEURAL INTERFACE...',
  '> CONNECTING TO MAINFRAME...',
  '> ENCRYPTING CHANNELS... [OK]',
  '> COMPILING PORTFOLIO MODULES...',
  '> RENDERING 3D ENVIRONMENT...',
  '> ACTIVATING NEON GRID...',
  '> SYSTEM ONLINE_',
]

export default function BootSequence() {
  const [visible, setVisible] = useState(true)
  const [currentLine, setCurrentLine] = useState(0)
  const [gridReady, setGridReady] = useState(false)

  useEffect(() => {
    if (currentLine < bootLines.length) {
      const timer = setTimeout(() => setCurrentLine(c => c + 1), 200)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => setGridReady(true), 300)
      return () => clearTimeout(timer)
    }
  }, [currentLine])

  useEffect(() => {
    if (gridReady) {
      const timer = setTimeout(() => setVisible(false), 600)
      return () => clearTimeout(timer)
    }
  }, [gridReady])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center"
          style={{
            zIndex: 100000,
            background: '#050508',
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Grid lines animation */}
          <motion.div
            className="absolute inset-0 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: gridReady ? 1 : 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(0,245,255,0.06) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0,245,255,0.06) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
              }}
            />
          </motion.div>

          {/* Terminal text */}
          <div className="relative z-10 w-full max-w-xl px-6">
            <div className="mb-6">
              <div
                className="text-xs tracking-widest mb-1"
                style={{ color: '#00f5ff', fontFamily: 'var(--font-mono)' }}
              >
                NILABHA_OS v2.0
              </div>
              <div
                className="h-px w-full"
                style={{
                  background: 'linear-gradient(90deg, #00f5ff, transparent)',
                  boxShadow: '0 0 10px #00f5ff',
                }}
              />
            </div>
            {bootLines.slice(0, currentLine).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className="text-sm mb-1"
                style={{
                  fontFamily: 'var(--font-mono)',
                  color: i === bootLines.length - 1 && currentLine >= bootLines.length
                    ? '#00f5ff'
                    : 'rgba(0, 245, 255, 0.6)',
                  textShadow:
                    i === bootLines.length - 1 && currentLine >= bootLines.length
                      ? '0 0 10px #00f5ff'
                      : 'none',
                }}
              >
                {line}
              </motion.div>
            ))}

            {/* Progress bar */}
            <div className="mt-4 h-1 w-full rounded overflow-hidden" style={{ background: 'rgba(0,245,255,0.1)' }}>
              <motion.div
                className="h-full rounded"
                style={{
                  background: 'linear-gradient(90deg, #00f5ff, #9d00ff)',
                  boxShadow: '0 0 10px #00f5ff',
                }}
                initial={{ width: '0%' }}
                animate={{ width: `${(currentLine / bootLines.length) * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
