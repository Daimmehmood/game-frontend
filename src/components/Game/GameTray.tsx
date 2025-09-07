// src/components/Game/GameTray.tsx
import React from 'react'
import { Tile } from '../../pages/Game'

interface GameTrayProps {
  tiles: Tile[]
}

const GameTray: React.FC<GameTrayProps> = ({ tiles }) => {
  return (
    <div className="glass p-4 rounded-xl">
      <h3 className="font-semibold mb-3 text-center">Tray ({tiles.length}/5)</h3>
      
      <div className="flex justify-center gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className={`
              w-12 h-12 rounded-lg border-2 border-dashed border-white/30
              flex items-center justify-center font-bold text-white text-sm
              ${index < tiles.length 
                ? `bg-gradient-to-br ${CRYPTO_COLORS[tiles[index]?.type] || 'from-gray-400 to-gray-600'} border-solid border-white/60` 
                : ''
              }
            `}
          >
            {index < tiles.length && (CRYPTO_ICONS[tiles[index].type] || tiles[index].type)}
          </div>
        ))}
      </div>
      
      {tiles.length >= 4 && (
        <div className="mt-2 text-center text-red-400 text-sm font-semibold">
          Warning: Tray almost full!
        </div>
      )}
    </div>
  )
}
