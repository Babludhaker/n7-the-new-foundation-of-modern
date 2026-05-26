import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Building2 } from 'lucide-react'

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display font-light text-3xl md:text-4xl text-white text-center mb-12"
        >
          Our Case Studies
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative bg-gradient-to-br from-n7-card via-n7-surface to-n7-bg rounded-2xl border border-n7-blue/15 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[320px]">
            {/* Left - X patterns */}
            <div className="relative dot-pattern bg-n7-bg/50 flex items-center justify-center p-10 border-r border-n7-border/30">
              <div className="grid grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="relative w-16 h-16"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-full h-1.5 bg-n7-blue rounded rotate-45 shadow-[0_0_20px_rgba(30,127,255,0.7)]" />
                      <div className="w-full h-1.5 bg-n7-blue rounded -rotate-45 shadow-[0_0_20px_rgba(30,127,255,0.7)] absolute" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right - Content */}
            <div className="p-10 md:p-12 flex flex-col justify-center">
              <h3 className="font-display font-light text-3xl md:text-4xl text-white leading-tight mb-6">
                How we help brand<br />reach out to more<br />people
              </h3>
              <div className="flex items-center gap-2 mb-8">
                <div className="w-6 h-6 rounded-full bg-n7-blue/30 flex items-center justify-center">
                  <Building2 size={12} className="text-n7-blue-bright" />
                </div>
                <span className="text-n7-muted text-sm">Zooswen</span>
              </div>
              <button className="btn-learn-more self-start">Read More</button>
            </div>
          </div>

          {/* Slider controls */}
          <div className="flex items-center justify-between p-6 border-t border-n7-border/30">
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-full border border-n7-border hover:border-n7-blue/50 flex items-center justify-center text-n7-muted hover:text-white transition">
                <ArrowLeft size={14} />
              </button>
              <button className="w-9 h-9 rounded-full border border-n7-border hover:border-n7-blue/50 flex items-center justify-center text-n7-muted hover:text-white transition">
                <ArrowRight size={14} />
              </button>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-n7-muted">
              <span className="text-white font-semibold">01</span>
              <span className="w-12 h-px bg-n7-border" />
              <span>02</span>
              <span>03</span>
            </div>
            <button className="text-[10px] tracking-widest uppercase text-n7-blue-bright font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowRight size={11} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
