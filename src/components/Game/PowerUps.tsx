// src/components/Game/PowerUps.tsx
import React from 'react'

const PowerUps: React.FC = () => {
  const powerUps = [
    { name: 'Remove', icon: '🗑️', cost: '0.002 BNB', description: 'Remove any tile' },
    { name: 'Undo', icon: '↶', cost: '0.002 BNB', description: 'Undo last move' },
    { name: 'Shuffle', icon: '🔀', cost: '0.002 BNB', description: 'Shuffle board' },
    { name: 'Resurrect', icon: '💖', cost: '0.002 BNB', description: 'Clear tray once' }
  ]

  return (
    <div className="glass p-4 rounded-xl">
      <h3 className="font-semibold mb-3">Power-ups</h3>
      
      <div className="grid grid-cols-2 gap-2">
        {powerUps.map((powerUp, index) => (
          <button
            key={index}
            className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-center border border-white/10"
            title={powerUp.description}
          >
            <div className="text-lg mb-1">{powerUp.icon}</div>
            <div className="text-xs font-semibold">{powerUp.name}</div>
            <div className="text-xs text-white/60">{powerUp.cost}</div>
          </button>
        ))}
      </div>
      
      <div className="mt-3 text-xs text-white/60 text-center">
        Connect wallet to purchase power-ups
      </div>
    </div>
  )
}

export default GameBoard
export { GameTray, GameStats, PowerUps }