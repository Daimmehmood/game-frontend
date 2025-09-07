// src/components/Game/PowerUps.tsx
import React from 'react'

interface PowerUp {
  id: string
  name: string
  icon: string
  cost: string
  description: string
  color: string
  available: boolean
}

const PowerUps: React.FC = () => {
  const powerUps: PowerUp[] = [
    { 
      id: 'remove',
      name: 'Remove', 
      icon: '🗑️', 
      cost: '0.002 BNB', 
      description: 'Remove any tile instantly',
      color: 'from-red-400 to-red-600',
      available: true
    },
    { 
      id: 'undo',
      name: 'Undo', 
      icon: '↶', 
      cost: '0.002 BNB', 
      description: 'Undo your last move',
      color: 'from-yellow-400 to-orange-500',
      available: true
    },
    { 
      id: 'shuffle',
      name: 'Shuffle', 
      icon: '🔀', 
      cost: '0.002 BNB', 
      description: 'Shuffle remaining tiles',
      color: 'from-purple-400 to-purple-600',
      available: true
    },
    { 
      id: 'resurrect',
      name: 'Resurrect', 
      icon: '💖', 
      cost: '0.002 BNB', 
      description: 'Clear tray after game over',
      color: 'from-pink-400 to-rose-500',
      available: true
    }
  ]

  const handlePowerUpClick = (powerUp: PowerUp) => {
    if (!powerUp.available) return
    console.log(`Using power-up: ${powerUp.name}`)
    // TODO: Implement power-up logic
  }

  return (
    <div className="glass-strong p-6 rounded-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gradient-primary">Power-ups</h3>
        <div className="text-xs text-white/60 bg-white/10 px-3 py-1 rounded-full">
          ⚡ Boost Your Game
        </div>
      </div>
      
      {/* Power-ups grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {powerUps.map((powerUp) => (
          <button
            key={powerUp.id}
            onClick={() => handlePowerUpClick(powerUp)}
            disabled={!powerUp.available}
            className={`
              power-up-btn group relative overflow-hidden
              ${!powerUp.available ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
            `}
            title={powerUp.description}
          >
            {/* Background gradient */}
            <div className={`
              absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300
              bg-gradient-to-br ${powerUp.color}
            `}></div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="power-up-icon text-2xl mb-2">{powerUp.icon}</div>
              <div className="text-sm font-bold text-white mb-1">{powerUp.name}</div>
              <div className="text-xs text-white/60">{powerUp.cost}</div>
            </div>

            {/* Shimmer effect on hover */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          </button>
        ))}
      </div>

      {/* Wallet connection prompt */}
      <div className="text-center p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl border border-white/10">
        <div className="text-sm text-white/80 mb-2">
          <span className="text-lg mr-2">🔒</span>
          Connect your wallet to use power-ups
        </div>
        <button className="btn-primary text-sm px-4 py-2">
          Connect Wallet
        </button>
      </div>

      {/* Power-up info */}
      <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
        <div className="text-xs text-white/60 text-center">
          💡 Power-ups are purchased with BNB and used instantly
        </div>
      </div>
    </div>
  )
}

export default PowerUps