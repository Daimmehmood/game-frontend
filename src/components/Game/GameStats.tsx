// src/components/Game/GameStats.tsx
import React from 'react'

interface GameStatsProps {
  score: number
  level: number
  moves: number
  tilesRemaining: number
}

const GameStats: React.FC<GameStatsProps> = ({ score, level, moves, tilesRemaining }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {/* Score Card */}
      <div className="stat-card group">
        <div className="text-3xl mb-2">🏆</div>
        <div className="stat-value score">{score.toLocaleString()}</div>
        <div className="text-sm text-white/70 font-medium">Score</div>
        <div className="mt-2 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
      </div>
      
      {/* Level Card */}
      <div className="stat-card group">
        <div className="text-3xl mb-2">🎮</div>
        <div className="stat-value level">{level}</div>
        <div className="text-sm text-white/70 font-medium">Level</div>
        <div className="mt-2 h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
      </div>
      
      {/* Moves Card */}
      <div className="stat-card group">
        <div className="text-3xl mb-2">👆</div>
        <div className="stat-value moves">{moves}</div>
        <div className="text-sm text-white/70 font-medium">Moves</div>
        <div className="mt-2 h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
      </div>
      
      {/* Tiles Remaining Card */}
      <div className="stat-card group">
        <div className="text-3xl mb-2">🧩</div>
        <div className={`stat-value tiles ${tilesRemaining === 0 ? 'animate-pulse' : ''}`}>
          {tilesRemaining}
        </div>
        <div className="text-sm text-white/70 font-medium">Tiles Left</div>
        <div className="mt-2 h-1 bg-gradient-to-r from-purple-400 to-violet-500 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
        
        {/* Progress bar for tiles */}
        <div className="mt-3">
          <div className="w-full bg-white/10 rounded-full h-1.5">
            <div 
              className="h-1.5 bg-gradient-to-r from-purple-400 to-violet-500 rounded-full transition-all duration-500"
              style={{ width: `${100 - (tilesRemaining / (level * 20)) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GameStats