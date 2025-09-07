// src/components/Game/GameBoard.tsx
import React from 'react'
import { Tile } from '../../pages/Game'

interface GameBoardProps {
  tiles: Tile[]
  onTileClick: (tile: Tile) => void
}

const CRYPTO_ICONS: { [key: string]: string } = {
  'BTC': '₿',
  'ETH': 'Ξ',
  'BNB': 'BNB',
  'SOL': '◎',
  'XRP': 'XRP',
  'ADA': '₳',
  'DOGE': 'Ð',
  'TON': 'TON'
}

const CRYPTO_COLORS: { [key: string]: string } = {
  'BTC': 'from-orange-400 to-orange-600',
  'ETH': 'from-blue-400 to-blue-600',
  'BNB': 'from-yellow-400 to-yellow-600',
  'SOL': 'from-purple-400 to-purple-600',
  'XRP': 'from-gray-400 to-gray-600',
  'ADA': 'from-blue-500 to-blue-700',
  'DOGE': 'from-yellow-300 to-yellow-500',
  'TON': 'from-cyan-400 to-cyan-600'
}

const GameBoard: React.FC<GameBoardProps> = ({ tiles, onTileClick }) => {
  const maxX = Math.max(...tiles.map(t => t.x), 0)
  const maxY = Math.max(...tiles.map(t => t.y), 0)
  const maxZ = Math.max(...tiles.map(t => t.z), 0)

  return (
    <div className="glass p-6 rounded-2xl">
      <h2 className="text-xl font-semibold mb-4 text-center">Game Board</h2>
      
      <div 
        className="relative mx-auto"
        style={{ 
          width: `${(maxX + 1) * 60}px`,
          height: `${(maxY + 1) * 60 + maxZ * 8}px`,
          minHeight: '400px'
        }}
      >
        {tiles.map(tile => (
          <div
            key={tile.id}
            className={`
              absolute w-12 h-12 rounded-lg cursor-pointer transition-all duration-200
              flex items-center justify-center font-bold text-white text-sm
              border-2 border-white/20 hover:border-white/40
              ${tile.blocked 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:scale-110 hover:z-50'
              }
              bg-gradient-to-br ${CRYPTO_COLORS[tile.type] || 'from-gray-400 to-gray-600'}
            `}
            style={{
              left: `${tile.x * 60}px`,
              top: `${tile.y * 60 - tile.z * 8}px`,
              zIndex: tile.z * 10 + tile.y
            }}
            onClick={() => !tile.blocked && onTileClick(tile)}
          >
            {CRYPTO_ICONS[tile.type] || tile.type}
          </div>
        ))}
      </div>
    </div>
  )
}



