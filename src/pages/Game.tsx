import React, { useState, useEffect } from 'react'
import GameBoard from '../components/Game/GameBoard'
import GameTray from '../components/Game/GameTray'
import GameStats from '../components/Game/GameStats'
import PowerUps from '../components/Game/PowerUps'

export interface Tile {
  id: string
  type: string
  x: number
  y: number
  z: number
  blocked: boolean
  selected: boolean
}

const CRYPTO_TYPES = ['BTC', 'ETH', 'BNB', 'SOL', 'XRP', 'ADA', 'DOGE', 'TON']

const Game = () => {
  const [tiles, setTiles] = useState<Tile[]>([])
  const [tray, setTray] = useState<Tile[]>([])
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [moves, setMoves] = useState(0)
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing')

  // Generate initial board
  useEffect(() => {
    generateBoard()
  }, [level])

  const generateBoard = () => {
    const newTiles: Tile[] = []
    const boardSize = 6 + level
    const layers = Math.min(2 + level, 4)
    
    // Generate tiles ensuring multiples of 3 for each type
    for (let z = 0; z < layers; z++) {
      for (let y = 0; y < boardSize; y++) {
        for (let x = 0; x < boardSize; x++) {
          // Skip some positions for interesting shapes
          if (Math.random() > 0.8 && z > 0) continue
          
          const tileType = CRYPTO_TYPES[Math.floor(Math.random() * CRYPTO_TYPES.length)]
          newTiles.push({
            id: `${x}-${y}-${z}`,
            type: tileType,
            x,
            y,
            z,
            blocked: false,
            selected: false
          })
        }
      }
    }

    // Ensure each type has multiples of 3
    const typeCounts: { [key: string]: number } = {}
    newTiles.forEach(tile => {
      typeCounts[tile.type] = (typeCounts[tile.type] || 0) + 1
    })

    Object.keys(typeCounts).forEach(type => {
      const count = typeCounts[type]
      const remainder = count % 3
      if (remainder !== 0) {
        const needed = 3 - remainder
        const tilesOfOtherTypes = newTiles.filter(t => t.type !== type)
        for (let i = 0; i < needed && i < tilesOfOtherTypes.length; i++) {
          tilesOfOtherTypes[i].type = type
        }
      }
    })

    // Calculate blocking
    newTiles.forEach(tile => {
      tile.blocked = isBlocked(tile, newTiles)
    })

    setTiles(newTiles)
    setTray([])
    setGameStatus('playing')
  }

  const isBlocked = (tile: Tile, allTiles: Tile[]): boolean => {
    return allTiles.some(other => 
      other.id !== tile.id &&
      other.x === tile.x &&
      other.y === tile.y &&
      other.z > tile.z
    )
  }

  const handleTileClick = (clickedTile: Tile) => {
    if (clickedTile.blocked || gameStatus !== 'playing') return

    const newTray = [...tray, clickedTile]
    const newTiles = tiles.filter(t => t.id !== clickedTile.id)
    
    // Recalculate blocking for remaining tiles
    newTiles.forEach(tile => {
      tile.blocked = isBlocked(tile, newTiles)
    })

    setMoves(moves + 1)

    // Check for 3-match
    const typeCount: { [key: string]: Tile[] } = {}
    newTray.forEach(tile => {
      if (!typeCount[tile.type]) typeCount[tile.type] = []
      typeCount[tile.type].push(tile)
    })

    let updatedTray = [...newTray]
    let scoreIncrease = 0

    Object.keys(typeCount).forEach(type => {
      if (typeCount[type].length >= 3) {
        // Remove 3 tiles of this type
        const tilesToRemove = typeCount[type].slice(0, 3)
        updatedTray = updatedTray.filter(t => !tilesToRemove.some(remove => remove.id === t.id))
        scoreIncrease += 30
      }
    })

    setTray(updatedTray)
    setScore(score + scoreIncrease)
    setTiles(newTiles)

    // Check win condition
    if (newTiles.length === 0) {
      setGameStatus('won')
      setLevel(level + 1)
    }
    // Check lose condition
    else if (updatedTray.length >= 5) {
      setGameStatus('lost')
    }
  }

  const resetGame = () => {
    setLevel(1)
    setScore(0)
    setMoves(0)
    generateBoard()
  }

  const nextLevel = () => {
    generateBoard()
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gradient-primary mb-2">
            Chain Shards
          </h1>
          <p className="text-white/70">
            Match 3 identical crypto tiles to clear them!
          </p>
        </div>

        {/* Game Stats */}
        <GameStats 
          score={score}
          level={level}
          moves={moves}
          tilesRemaining={tiles.length}
        />

        {/* Game Board */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <div className="flex-1">
            <GameBoard 
              tiles={tiles}
              onTileClick={handleTileClick}
            />
          </div>

          <div className="w-full lg:w-80 space-y-4">
            {/* Tray */}
            <GameTray tiles={tray} />
            
            {/* Power-ups */}
            <PowerUps />

            {/* Game Controls */}
            <div className="glass p-4 space-y-3">
              <h3 className="font-semibold text-lg">Game Controls</h3>
              
              {gameStatus === 'won' && (
                <div className="text-center">
                  <p className="text-green-400 font-semibold mb-3">
                    Level {level - 1} Complete!
                  </p>
                  <button 
                    onClick={nextLevel}
                    className="btn-primary w-full"
                  >
                    Next Level
                  </button>
                </div>
              )}

              {gameStatus === 'lost' && (
                <div className="text-center">
                  <p className="text-red-400 font-semibold mb-3">
                    Game Over! Tray is full.
                  </p>
                  <button 
                    onClick={resetGame}
                    className="btn-primary w-full"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {gameStatus === 'playing' && (
                <button 
                  onClick={resetGame}
                  className="w-full py-2 px-4 bg-gray-600 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  Restart Game
                </button>
              )}
            </div>

            {/* How to Play */}
            <div className="glass p-4">
              <h3 className="font-semibold text-lg mb-3">How to Play</h3>
              <ul className="text-sm text-white/70 space-y-2">
                <li>• Click tiles to move them to the tray</li>
                <li>• Match 3 identical tiles to clear them</li>
                <li>• Only unblocked tiles can be selected</li>
                <li>• Don't let the tray reach 5 tiles!</li>
                <li>• Clear all tiles to advance</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Game