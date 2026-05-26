import { motion } from 'framer-motion'
import { ArrowUpRight, CreditCard, TrendingUp } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden">
      {/* Glowing background */}
      <div className="hero-glow w-[800px] h-[800px] -top-40 -right-40" />
      <div className="hero-glow w-[600px] h-[600px] top-40 -left-40 opacity-50" />
      <div className="noise-overlay" />

      {/* Large N7 watermark */}
      <div className="n7-watermark text-[400px] -right-20 top-10 leading-none">N7</div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="font-display font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-white mb-6">
              The new foundation<br />of modern banking
            </h1>
            <p className="text-n7-muted text-base max-w-md mb-10 leading-relaxed">
              We drive innovation and growth, provide seamless customer experience and operational excellence.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
              >
                Request Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>

          {/* Right side - Floating mockups */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[480px]"
          >
            {/* Background glow circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-96 h-96 rounded-full bg-n7-blue/10 blur-3xl" />
            </div>

            {/* Phone mockup */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-8 left-8 w-44 h-80 bg-gradient-to-br from-n7-card to-n7-surface rounded-3xl border border-n7-blue/20 shadow-2xl shadow-n7-blue/20 p-3"
            >
              <div className="bg-n7-bg rounded-2xl h-full p-4 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-n7-blue/30" />
                  <div className="text-[10px] text-n7-muted">Test Kross</div>
                </div>
                <div className="bg-n7-blue/10 rounded-lg p-3 mt-2">
                  <div className="text-[9px] text-n7-muted">Account Balance</div>
                  <div className="text-white text-sm font-semibold mt-1">$42,295.00 USD</div>
                </div>
                <div className="text-[9px] text-n7-muted mt-2">Recent activity</div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-2 py-1">
                    <div className="w-6 h-6 rounded-full bg-n7-border" />
                    <div className="flex-1">
                      <div className="h-1.5 bg-n7-border rounded w-3/4" />
                      <div className="h-1 bg-n7-border/50 rounded w-1/2 mt-1" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Dashboard card */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute top-20 right-0 w-80 bg-gradient-to-br from-n7-card to-n7-surface rounded-2xl border border-n7-blue/20 shadow-2xl shadow-n7-blue/20 p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-[10px] text-n7-muted">Recent activity</div>
                <div className="text-white text-lg font-semibold">$42,295.00 USD</div>
              </div>
              <div className="flex gap-2 mb-4">
                {['Outgoing', 'Incoming', 'Stocks'].map((t, i) => (
                  <div key={i} className={`text-[9px] px-2 py-1 rounded ${i === 0 ? 'bg-n7-blue text-white' : 'bg-n7-border text-n7-muted'}`}>{t}</div>
                ))}
              </div>
              {[
                { name: 'Apple Store', amt: '-$120.00' },
                { name: 'Salary', amt: '+$3,200.00' },
                { name: 'Netflix', amt: '-$15.99' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-n7-border/30 last:border-0">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-n7-blue/20 flex items-center justify-center">
                      <CreditCard size={12} className="text-n7-blue-bright" />
                    </div>
                    <div className="text-[11px] text-white">{item.name}</div>
                  </div>
                  <div className="text-[10px] text-n7-muted">{item.amt}</div>
                </div>
              ))}
            </motion.div>

            {/* Small floating card */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-4 left-32 w-32 h-20 bg-gradient-to-br from-n7-blue to-n7-blue-glow rounded-xl shadow-xl shadow-n7-blue/40 p-3"
            >
              <TrendingUp size={14} className="text-white" />
              <div className="text-[9px] text-white/80 mt-2">Growth</div>
              <div className="text-white text-xs font-semibold">+24.5%</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Trusted by section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 flex items-center gap-8 flex-wrap"
        >
          <span className="text-xs text-n7-muted">Trusted By:</span>
          {['SHIELD', 'SmartFinder', 'Zooswen', 'AVOMoxie', 'Kontowork', 'sourdere'].map((brand, i) => (
            <span key={i} className="text-xs text-n7-dim hover:text-n7-muted transition cursor-pointer">
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
