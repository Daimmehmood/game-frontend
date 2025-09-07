// src/components/Game/GameBoard.tsx
import React from 'react'
import type { Tile } from '../../pages/Game'

interface GameBoardProps {
  tiles: Tile[]
  onTileClick: (tile: Tile) => void
}

// Crypto icons with proper Unicode symbols
const CRYPTO_ICONS: { [key: string]: string } = {
  'BTC': '₿',
  'ETH': 'Ξ', 
  'BNB': '◉',
  'SOL': '◎',
  'XRP': '✕',
  'ADA': '₳',
  'DOGE': 'Ð',
  'TON': '◆'
}

// Crypto tile class names
const CRYPTO_CLASSES: { [key: string]: string } = {
  'BTC': 'tile-btc',
  'ETH': 'tile-eth',
  'BNB': 'tile-bnb',
  'SOL': 'tile-sol',
  'XRP': 'tile-xrp',
  'ADA': 'tile-ada',
  'DOGE': 'tile-doge',
  'TON': 'tile-ton'
}

const GameBoard: React.FC<GameBoardProps> = ({ tiles, onTileClick }) => {
  const maxX = Math.max(...tiles.map(t => t.x), 0)
  const maxY = Math.max(...tiles.map(t => t.y), 0)
  const maxZ = Math.max(...tiles.map(t => t.z), 0)

  return (
    <div className="game-board relative">
      {/* Board title */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gradient-primary mb-2">
          Game Board
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full"></div>
      </div>
      
      {/* Game board container */}
      <div 
        className="relative mx-auto"
        style={{ 
          width: `${Math.max((maxX + 1) * 60, 300)}px`,
          height: `${Math.max((maxY + 1) * 60 + maxZ * 12, 300)}px`,
          minHeight: '400px'
        }}
      >
        {/* Board background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `
              radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)
            `,
            backgroundSize: '30px 30px'
          }}></div>
        </div>

        {/* Render tiles */}
        {tiles.map((tile, index) => (
          <div
            key={tile.id}
            className={`
              crypto-tile
              ${CRYPTO_CLASSES[tile.type] || 'tile-btc'}
              ${tile.blocked ? 'blocked' : ''}
            `}
            style={{
              left: `${tile.x * 60}px`,
              top: `${tile.y * 60 - tile.z * 12}px`,
              zIndex: tile.z * 100 + tile.y * 10 + tile.x,
              animationDelay: `${index * 0.05}s`
            }}
            onClick={() => !tile.blocked && onTileClick(tile)}
            title={`${tile.type} ${tile.blocked ? '(Blocked)' : ''}`}
          >
            <span className="relative z-10">
              {CRYPTO_ICONS[tile.type] || tile.type}
            </span>
            
            {/* Tile shine effect */}
            {!tile.blocked && (
              <div className="absolute inset-0 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full hover:translate-x-full transition-transform duration-700"></div>
              </div>
            )}
          </div>
        ))}

        {/* Empty board message */}
        {tiles.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🎉</div>
              <div className="text-xl font-semibold text-gradient-gold">
                Board Cleared!
              </div>
              <div className="text-white/60 mt-2">
                Ready for next level
              </div>
            </div>
          </div>
        )}

        {/* Board glow effect */}
        <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/20 rounded-3xl blur-xl -z-10"></div>
      </div>

      {/* Board stats */}
      <div className="mt-6 flex justify-center space-x-4 text-sm text-white/60">
        <span>Tiles: {tiles.length}</span>
        <span>•</span>
        <span>Layers: {maxZ + 1}</span>
        <span>•</span>
        <span>Size: {maxX + 1}×{maxY + 1}</span>
      </div>
    </div>
  )
}

export default GameBoard