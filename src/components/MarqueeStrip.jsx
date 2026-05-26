import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function MarqueeStrip() {
  const items = ['N7', 'Say 👋', 'to the new way of banking', 'CB7', 'Say', 'N7', 'Say 👋', 'to the new way of banking', 'CB7', 'Say']

  return (
    <section className="relative py-8 bg-n7-blue/[0.08] border-y border-n7-blue/20 overflow-hidden">
      <motion.div
        animate={{ x: [0, -1200] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex items-center gap-8 whitespace-nowrap"
      >
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
            <span className={`text-2xl md:text-3xl font-display ${item === 'N7' || item === 'CB7' ? 'font-bold text-n7-blue-bright' : 'font-light text-white'}`}>
              {item}
            </span>
            <Sparkles size={18} className="text-n7-blue-bright" />
          </div>
        ))}
      </motion.div>
    </section>
  )
}
