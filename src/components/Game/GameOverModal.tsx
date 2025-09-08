// src/components/Game/GameOverModal.tsx
import React from 'react'

interface GameOverModalProps {
  gameStatus: 'playing' | 'won' | 'lost'
  level: number
  score: number
  onNextLevel: () => void
  onRestartLevel: () => void
  onResetGame: () => void
  onClose?: () => void
}

const GameOverModal: React.FC<GameOverModalProps> = ({
  gameStatus,
  level,
  score,
  onNextLevel,
  onRestartLevel,
  onResetGame,
  onClose
}) => {
  if (gameStatus === 'playing') return null

  const isWon = gameStatus === 'won'
  const isLost = gameStatus === 'lost'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className={`
        relative max-w-md w-full mx-auto transform transition-all duration-300
        ${isWon ? 'animate-bounce' : 'animate-pulse'}
      `}>
        <div className={`
          glass-strong p-8 rounded-3xl border-2 shadow-2xl
          ${isWon 
            ? 'border-green-400/50 bg-green-900/20' 
            : 'border-red-400/50 bg-red-900/20'
          }
        `}>
          {/* Close button */}
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          {/* Won State */}
          {isWon && (
            <>
              <div className="text-center mb-6">
                <div className="text-6xl mb-4 animate-bounce">🎉</div>
                <h2 className="text-3xl font-bold text-green-400 mb-2">
                  Level Complete!
                </h2>
                <div className="text-lg text-white/80 mb-4">
                  Congratulations! You cleared level {level}
                </div>
                <div className="inline-flex items-center bg-green-500/20 px-4 py-2 rounded-full border border-green-400/30">
                  <span className="text-green-400 font-semibold">
                    +{30 * level} points earned
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={onNextLevel}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/25"
                >
                  Continue to Level {level + 1} →
                </button>
                
                <button 
                  onClick={onRestartLevel}
                  className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 border border-white/20 hover:border-white/40"
                >
                  Replay Level {level}
                </button>
                
                <button 
                  onClick={onResetGame}
                  className="w-full text-white/60 hover:text-white/80 font-medium py-2 transition-colors"
                >
                  Start Over
                </button>
              </div>
            </>
          )}

          {/* Lost State */}
          {isLost && (
            <>
              <div className="text-center mb-6">
                <div className="text-6xl mb-4 animate-pulse">💥</div>
                <h2 className="text-3xl font-bold text-red-400 mb-2">
                  Game Over!
                </h2>
                <div className="text-lg text-white/80 mb-4">
                  Tray is full - No more moves possible
                </div>
                <div className="inline-flex items-center bg-red-500/20 px-4 py-2 rounded-full border border-red-400/30">
                  <span className="text-red-400 font-semibold">
                    Final Score: {score.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={onRestartLevel}
                  className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25"
                >
                  🔄 Retry Level {level}
                </button>
                
                <button 
                  onClick={onResetGame}
                  className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 border border-white/20 hover:border-white/40"
                >
                  🏠 Start Over
                </button>
              </div>

              {/* Encouragement message */}
              <div className="mt-6 text-center p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="text-sm text-white/70">
                  💡 Try to plan your moves ahead and clear matches quickly!
                </div>
              </div>
            </>
          )}

          {/* Glow effect */}
          <div className={`
            absolute -inset-2 rounded-3xl blur-xl -z-10 transition-all duration-500
            ${isWon 
              ? 'bg-green-500/20' 
              : 'bg-red-500/20'
            }
          `}></div>
        </div>
      </div>
    </div>
  )
}

export default GameOverModal