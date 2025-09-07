import React from 'react'

const Navbar = () => {
  return (
    <nav className="glass border-b border-white/10 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="text-xl font-bold text-gradient-primary">
          Chain Shards
        </div>
        <div className="flex items-center space-x-6">
          <a href="/" className="nav-link">Home</a>
          <a href="/game" className="nav-link">Play</a>
          <a href="/leaderboard" className="nav-link">Leaderboard</a>
          <button className="btn-primary">Connect Wallet</button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar