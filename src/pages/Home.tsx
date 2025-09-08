import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen relative">
      {/* Enhanced background */}
      <div className="game-background">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
      </div>

      <div className="relative z-10">
        {/* Hero section */}
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="text-center max-w-6xl mx-auto">
            {/* Main title */}
            <div className="mb-8 mt-10">
              <h1 className="text-6xl md:text-8xl font-bold mb-6 text-gradient-primary">
                Chain Shards
              </h1>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-6 py-3 rounded-full border border-white/20 mb-6">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-white/80 font-medium">Powered by Blockchain</span>
              </div>
            </div>
            
            {/* Subtitle */}
            <p className="text-xl md:text-3xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed">
              The ultimate <span className="text-gradient-gold font-bold">tile-matching puzzle game</span> with 
              <span className="text-gradient-primary font-bold"> cryptocurrency rewards</span>.
              <br />
              Match crypto tiles, earn BNB, and compete with players worldwide!
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Link to="/game">
                <button className="btn-primary text-xl px-10 py-5 group relative overflow-hidden">
                  <span className="relative z-10 flex items-center gap-3">
                    🎮 Play Now
                    <div className="transform group-hover:translate-x-1 transition-transform">→</div>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>
              </Link>
              
              <Link to="/leaderboard">
                <button className="btn-secondary text-xl px-10 py-5 group">
                  <span className="flex items-center gap-3">
                    🏆 Leaderboard
                    <div className="transform group-hover:scale-110 transition-transform">📊</div>
                  </span>
                </button>
              </Link>
            </div>

            {/* Feature cards */}
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="glass-strong p-8 rounded-2xl group hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">🎯</div>
                <h3 className="text-2xl font-bold mb-4 text-gradient-primary">Easy to Learn</h3>
                <p className="text-white/80 leading-relaxed">
                  Simple tile-matching mechanics with <strong>crypto-themed tiles</strong>. 
                  Anyone can master the basics in minutes and start earning rewards!
                </p>
                <div className="mt-4 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="glass-strong p-8 rounded-2xl group hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">💰</div>
                <h3 className="text-2xl font-bold mb-4 text-gradient-gold">Earn Real BNB</h3>
                <p className="text-white/80 leading-relaxed">
                  Win <strong>real BNB prizes</strong> by reaching high levels first in timed rounds. 
                  The faster and better you play, the more you earn!
                </p>
                <div className="mt-4 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="glass-strong p-8 rounded-2xl group hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">🌍</div>
                <h3 className="text-2xl font-bold mb-4 text-gradient-primary">Global Competition</h3>
                <p className="text-white/80 leading-relaxed">
                  Compete against players worldwide in <strong>24-hour rounds</strong>. 
                  Climb the leaderboard and prove you're the ultimate Chain Shards champion!
                </p>
                <div className="mt-4 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-50 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>

            {/* Game preview section */}
            <div className="mt-20 glass-strong p-8 rounded-3xl max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gradient-primary mb-6">Game Preview</h2>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center font-bold text-white">₿</div>
                    <span className="text-white/80">Bitcoin tiles with authentic crypto symbols</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center font-bold text-white">Ξ</div>
                    <span className="text-white/80">Ethereum tiles with glassmorphism effects</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center font-bold text-white">◉</div>
                    <span className="text-white/80">BNB tiles with smooth animations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center font-bold text-white">◎</div>
                    <span className="text-white/80">Solana tiles with 3D layered gameplay</span>
                  </div>
                </div>
                <div className="relative">
                  <div className="grid grid-cols-4 gap-2 p-6 bg-white/5 rounded-2xl border border-white/10">
                    {/* Demo tiles */}
                    {['₿', 'Ξ', '◉', '◎', '₿', 'Ξ', '◉', '◎', '₿', 'Ξ', '◉', '◎', '₿', 'Ξ', '◉', '◎'].map((symbol, i) => (
                      <div key={i} className={`
                        w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm
                        ${symbol === '₿' ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                          symbol === 'Ξ' ? 'bg-gradient-to-br from-blue-400 to-blue-600' :
                          symbol === '◉' ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                          'bg-gradient-to-br from-purple-400 to-purple-600'}
                        hover:scale-110 transition-transform cursor-pointer
                      `}
                      style={{ animationDelay: `${i * 0.1}s` }}
                    >
                      {symbol}
                    </div>
                    ))}
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl -z-10"></div>
                </div>
              </div>
            </div>

            {/* Stats section */}
            <div className="mt-20 grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="glass p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-gradient-gold mb-2">0.02</div>
                <div className="text-white/70 text-sm">BNB Entry Fee</div>
              </div>
              <div className="glass p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-gradient-primary mb-2">24H</div>
                <div className="text-white/70 text-sm">Round Duration</div>
              </div>
              <div className="glass p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-gradient-primary mb-2">60%</div>
                <div className="text-white/70 text-sm">To Prize Pool</div>
              </div>
              <div className="glass p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-gradient-gold mb-2">5%</div>
                <div className="text-white/70 text-sm">Referral Bonus</div>
              </div>
            </div>

            {/* Call to action */}
            <div className="mt-20 glass-strong p-10 rounded-3xl max-w-3xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-gradient-primary mb-4">Ready to Start Earning?</h2>
              <p className="text-xl text-white/80 mb-8">
                Join thousands of players competing for BNB prizes every day!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/game">
                  <button className="btn-primary text-lg px-8 py-4 group">
                    <span className="flex items-center gap-2">
                      🚀 Start Playing Now
                      <div className="transform group-hover:translate-x-1 transition-transform">→</div>
                    </span>
                  </button>
                </Link>
                <button className="btn-secondary text-lg px-8 py-4">
                  📖 Learn More
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="py-12 text-center text-white/60 border-t mt-10 border-white/10">
          <div className="max-w-4xl mx-auto px-4">
            <p className="mb-4">
              Chain Shards - Where Gaming Meets DeFi
            </p>
            <div className="flex justify-center gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
              <a href="#" className="hover:text-white transition-colors">Community</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home