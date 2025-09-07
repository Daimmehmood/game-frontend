import { useState, useEffect } from 'react'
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
    const boardSize = Math.min(4 + level, 8) // Cap board size
    const layers = Math.min(2 + Math.floor(level / 2), 4) // Cap layers
    
    // Generate tiles ensuring multiples of 3 for each type
    for (let z = 0; z < layers; z++) {
      for (let y = 0; y < boardSize; y++) {
        for (let x = 0; x < boardSize; x++) {
          // Skip some positions for interesting shapes
          if (Math.random() > 0.85 && z > 0) continue
          
          const tileType = CRYPTO_TYPES[Math.floor(Math.random() * Math.min(4 + level, CRYPTO_TYPES.length))]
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
        scoreIncrease += 30 * level // Score multiplier based on level
        
        // TODO: Play glass-breaking sound effect here
        console.log('Glass breaking sound should play here!')
      }
    })

    setTray(updatedTray)
    setScore(score + scoreIncrease)
    setTiles(newTiles)

    // Check win condition
    if (newTiles.length === 0) {
      setGameStatus('won')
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
    setLevel(level + 1)
    generateBoard()
  }

  const restartLevel = () => {
    setMoves(0)
    generateBoard()
  }

  return (
    <div className="min-h-screen relative">
      {/* Enhanced background */}
      <div className="game-background">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
      </div>

      <div className="relative z-10 p-4 pb-8">
        <div className="max-w-7xl mx-auto">
          {/* Game header */}
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gradient-primary mb-4">
              Chain Shards
            </h1>
            <p className="text-xl text-white/80 mb-2">
              Match 3 identical crypto tiles to clear them!
            </p>
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-white/70">Live Game Session</span>
            </div>
          </div>

          {/* Game Stats */}
          <GameStats 
            score={score}
            level={level}
            moves={moves}
            tilesRemaining={tiles.length}
          />

          {/* Main game layout */}
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Game board - takes 2 columns */}
            <div className="lg:col-span-2">
              <GameBoard 
                tiles={tiles}
                onTileClick={handleTileClick}
              />
            </div>

            {/* Side panel - takes 1 column */}
            <div className="space-y-6">
              {/* Tray */}
              <GameTray tiles={tray} />
              
              {/* Power-ups */}
              <PowerUps />

              {/* Game status and controls */}
              <div className="glass-strong p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-gradient-primary mb-4">Game Control</h3>
                
                {gameStatus === 'won' && (
                  <div className="game-status won mb-4">
                    <div className="text-2xl mb-2">🎉</div>
                    <div className="text-lg font-bold mb-2">Level {level} Complete!</div>
                    <div className="text-sm mb-4">
                      Score: +{30 * level} points
                    </div>
                    <button 
                      onClick={nextLevel}
                      className="btn-primary w-full mb-2"
                    >
                      Continue to Level {level + 1}
                    </button>
                  </div>
                )}

                {gameStatus === 'lost' && (
                  <div className="game-status lost mb-4">
                    <div className="text-2xl mb-2">💥</div>
                    <div className="text-lg font-bold mb-2">Game Over!</div>
                    <div className="text-sm mb-4">
                      Tray is full - No more moves possible
                    </div>
                    <div className="space-y-2">
                      <button 
                        onClick={restartLevel}
                        className="btn-primary w-full"
                      >
                        Retry Level {level}
                      </button>
                      <button 
                        onClick={resetGame}
                        className="btn-secondary w-full"
                      >
                        Start Over
                      </button>
                    </div>
                  </div>
                )}

                {gameStatus === 'playing' && (
                  <div className="space-y-3">
                    <button 
                      onClick={restartLevel}
                      className="btn-secondary w-full"
                    >
                      🔄 Restart Level
                    </button>
                    <button 
                      onClick={resetGame}
                      className="btn-secondary w-full"
                    >
                      🏠 Start Over
                    </button>
                  </div>
                )}
              </div>

              {/* How to play */}
              <div className="glass p-6 rounded-2xl">
                <h3 className="text-lg font-bold mb-4 text-gradient-primary">
                  🎯 How to Play
                </h3>
                <ul className="space-y-3 text-sm text-white/80">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-400">•</span>
                    <span>Click on <strong>unblocked tiles</strong> to move them to the tray</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">•</span>
                    <span>Match <strong>3 identical tiles</strong> to clear them and score points</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-yellow-400">•</span>
                    <span>Only tiles without others <strong>stacked above</strong> can be selected</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400">•</span>
                    <span>Don't let the tray reach <strong>5 tiles</strong> without a match!</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-400">•</span>
                    <span>Clear <strong>all tiles</strong> to advance to the next level</span>
                  </li>
                </ul>
              </div>

              {/* Game info */}
              <div className="glass p-4 rounded-xl">
                <div className="text-center text-xs text-white/60">
                  <div className="mb-2">🔗 Chain Shards v1.0</div>
                  <div>Built with ❤️ for crypto gamers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Game