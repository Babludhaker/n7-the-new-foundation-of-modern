import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const insights = [
  { title: 'How to transition from a traditional to a digital bank', date: 'David Smith • 27/08/24', size: 'large' },
  { title: 'How to transition from a traditional to a digital bank', date: 'David Smith • 27/08/24', size: 'small' },
  { title: 'How to transition from a traditional to a digital bank', date: 'David Smith • 27/08/24', size: 'small' },
]

export default function Insights() {
  return (
    <section id="insights" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <h2 className="font-display font-light text-3xl md:text-4xl text-white leading-tight mb-6">
              Get yourself up-to-speed on<br />all the things happening in<br />fintech
            </h2>
            <button className="btn-learn-more">Insights</button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <InsightCard size="large" />
          </motion.div>
        </div>

        {/* Two smaller cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:ml-[33%]">
          <InsightCard size="small" />
          <InsightCard size="small" />
        </div>

        <div className="text-right mt-6 lg:ml-[33%]">
          <button className="text-[10px] tracking-widest uppercase text-n7-blue-bright font-semibold flex items-center gap-1 ml-auto hover:gap-2 transition-all">
            Read All Insights <ArrowRight size={11} />
          </button>
        </div>
      </div>
    </section>
  )
}

function InsightCard({ size }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="gradient-border rounded-xl overflow-hidden group cursor-pointer"
    >
      {/* X pattern image area */}
      <div className={`relative bg-gradient-to-br from-n7-card to-n7-surface ${size === 'large' ? 'h-48' : 'h-40'} flex items-center justify-around p-6 border-b border-n7-border/30`}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="relative w-12 h-12">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-1 bg-n7-blue rounded rotate-45 shadow-[0_0_15px_rgba(30,127,255,0.6)]" />
              <div className="w-full h-1 bg-n7-blue rounded -rotate-45 shadow-[0_0_15px_rgba(30,127,255,0.6)] absolute" />
            </div>
          </div>
        ))}
      </div>

      <div className="p-5">
        <div className="text-[10px] uppercase tracking-widest text-n7-muted mb-2">Getting Started</div>
        <h3 className="font-display font-semibold text-base text-white mb-3 leading-tight group-hover:text-n7-blue-bright transition">
          How to transition<br />from a traditional to<br />a digital bank
        </h3>
        <div className="text-[10px] text-n7-muted mb-4">David Smith • 27/08/24</div>
        <button className="text-[10px] tracking-widest uppercase text-white font-semibold flex items-center gap-1 group-hover:text-n7-blue-bright group-hover:gap-2 transition-all">
          Read More <ArrowRight size={11} />
        </button>
      </div>
    </motion.div>
  )
}
