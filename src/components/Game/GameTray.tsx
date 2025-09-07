// src/components/Game/GameTray.tsx
import React from 'react'
import type { Tile } from '../../pages/Game'

interface GameTrayProps {
  tiles: Tile[]
}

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

const GameTray: React.FC<GameTrayProps> = ({ tiles }) => {
  const isNearFull = tiles.length >= 4
  const isCritical = tiles.length >= 5

  return (
    <div className="game-tray relative">
      {/* Tray header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg">Tile Tray</h3>
        <div className={`
          px-3 py-1 rounded-full text-sm font-medium
          ${isCritical 
            ? 'bg-red-500/20 text-red-400 border border-red-500/40' 
            : isNearFull 
            ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40'
            : 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
          }
        `}>
          {tiles.length}/5
        </div>
      </div>
      
      {/* Tray slots */}
      <div className="flex justify-center gap-3 mb-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className={`
              tray-slot
              ${index < tiles.length ? 'filled' : ''}
              ${index < tiles.length && isNearFull ? 'warning' : ''}
              ${index < tiles.length ? CRYPTO_CLASSES[tiles[index]?.type] : ''}
            `}
            style={{
              animationDelay: `${index * 0.1}s`
            }}
          >
            {index < tiles.length && (
              <>
                <span className="relative z-10 font-bold text-white">
                  {CRYPTO_ICONS[tiles[index].type] || tiles[index].type}
                </span>
                
                {/* Slot filled effect */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/10 to-transparent"></div>
              </>
            )}
            
            {/* Empty slot placeholder */}
            {index >= tiles.length && (
              <div className="text-white/30 text-xs font-medium">
                {index + 1}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Warning messages */}
      {isCritical && (
        <div className="game-status lost">
          <div className="text-lg font-bold mb-1">⚠️ GAME OVER!</div>
          <div className="text-sm">Tray is full - No more moves possible</div>
        </div>
      )}
      
      {isNearFull && !isCritical && (
        <div className="text-center p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
          <div className="text-yellow-400 font-semibold text-sm mb-1">
            ⚡ Warning: Tray Almost Full!
          </div>
          <div className="text-yellow-300/80 text-xs">
            Match tiles quickly or game over!
          </div>
        </div>
      )}

      {/* Instructions */}
      {tiles.length === 0 && (
        <div className="text-center p-4 text-white/60">
          <div className="text-2xl mb-2">🎯</div>
          <div className="text-sm">
            Click tiles to add them to the tray
          </div>
          <div className="text-xs mt-1 opacity-75">
            Match 3 identical tiles to clear them
          </div>
        </div>
      )}

      {/* Tray glow effect */}
      <div className={`
        absolute -inset-2 rounded-xl blur-lg -z-10 transition-all duration-500
        ${isCritical 
          ? 'bg-red-500/20' 
          : isNearFull 
          ? 'bg-yellow-500/20' 
          : 'bg-blue-500/10'
        }
      `}></div>
    </div>
  )
}

export default GameTray