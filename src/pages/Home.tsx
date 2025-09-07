import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient-primary">
          Chain Shards
        </h1>
        
        <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto">
          The ultimate tile-matching puzzle game with cryptocurrency rewards. 
          Match crypto tiles, earn BNB, and compete with players worldwide!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link to="/game">
            <button className="btn-primary text-lg px-8 py-4">
              🎮 Play Now
            </button>
          </Link>
          
          <Link to="/leaderboard">
            <button className="py-4 px-8 rounded-xl bg-white/10 hover:bg-white/20 transition-all border border-white/20 hover:border-white/40">
              🏆 Leaderboard
            </button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="glass p-6 rounded-xl">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Easy to Learn</h3>
            <p className="text-white/70">Simple tile-matching mechanics that anyone can master</p>
          </div>
          
          <div className="glass p-6 rounded-xl">
            <div className="text-3xl mb-3">💰</div>
            <h3 className="text-xl font-semibold mb-2">Earn Rewards</h3>
            <p className="text-white/70">Win real BNB prizes by reaching high levels first</p>
          </div>
          
          <div className="glass p-6 rounded-xl">
            <div className="text-3xl mb-3">🌍</div>
            <h3 className="text-xl font-semibold mb-2">Global Competition</h3>
            <p className="text-white/70">Compete against players worldwide in timed rounds</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home