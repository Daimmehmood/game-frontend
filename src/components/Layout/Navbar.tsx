import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="glass border-b border-white/10 px-4 py-4 mx-20 my-10 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-xl flex items-center justify-center font-bold text-white text-lg group-hover:scale-110 transition-transform">
              ⚡
            </div>
            <div className="absolute -inset-1 bg-gradient-to-br from-blue-400 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity -z-10"></div>
          </div>
          <div className="text-2xl font-bold text-gradient-primary">
            Chain Shards
          </div>
        </Link>

        {/* Navigation links */}
        <div className="hidden md:flex items-center space-x-2">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'bg-white/15 text-white' : ''}`}
          >
            🏠 Home
          </Link>
          <Link 
            to="/game" 
            className={`nav-link ${isActive('/game') ? 'bg-white/15 text-white' : ''}`}
          >
            🎮 Play
          </Link>
          <Link 
            to="/leaderboard" 
            className={`nav-link ${isActive('/leaderboard') ? 'bg-white/15 text-white' : ''}`}
          >
            🏆 Leaderboard
          </Link>
          <Link 
            to="/dashboard" 
            className={`nav-link ${isActive('/dashboard') ? 'bg-white/15 text-white' : ''}`}
          >
            📊 Dashboard
          </Link>
        </div>

        {/* Right side - Wallet & Language */}
        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <button className="btn-secondary text-sm px-3 py-2 hidden sm:block">
            🌐 EN
          </button>

          {/* Prize pool indicator */}
          <div className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 px-4 py-2 rounded-lg border border-green-500/30">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 font-medium text-sm">
              Pool: 2.45 BNB
            </span>
          </div>

          {/* Connect wallet button */}
          <button className="btn-primary group relative overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
              Connect Wallet
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
            <div className="w-6 h-6 flex flex-col justify-center gap-1">
              <div className="w-full h-0.5 bg-white rounded"></div>
              <div className="w-full h-0.5 bg-white rounded"></div>
              <div className="w-full h-0.5 bg-white rounded"></div>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile navigation menu - you can add state to show/hide this */}
      <div className="md:hidden mt-4 pt-4 border-t border-white/10">
        <div className="flex flex-col space-y-2">
          <Link to="/" className="nav-link block">🏠 Home</Link>
          <Link to="/game" className="nav-link block">🎮 Play</Link>
          <Link to="/leaderboard" className="nav-link block">🏆 Leaderboard</Link>
          <Link to="/dashboard" className="nav-link block">📊 Dashboard</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar