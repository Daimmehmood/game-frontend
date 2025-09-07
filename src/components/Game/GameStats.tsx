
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
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="glass p-4 rounded-xl text-center">
        <div className="text-2xl font-bold text-yellow-400">{score}</div>
        <div className="text-sm text-white/70">Score</div>
      </div>
      
      <div className="glass p-4 rounded-xl text-center">
        <div className="text-2xl font-bold text-blue-400">{level}</div>
        <div className="text-sm text-white/70">Level</div>
      </div>
      
      <div className="glass p-4 rounded-xl text-center">
        <div className="text-2xl font-bold text-green-400">{moves}</div>
        <div className="text-sm text-white/70">Moves</div>
      </div>
      
      <div className="glass p-4 rounded-xl text-center">
        <div className="text-2xl font-bold text-purple-400">{tilesRemaining}</div>
        <div className="text-sm text-white/70">Tiles Left</div>
      </div>
    </div>
  )
}