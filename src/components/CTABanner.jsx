import { motion } from 'framer-motion'

export default function CTABanner({ description }) {
  return (
    <section className="relative py-12">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-n7-card via-n7-surface to-n7-bg rounded-2xl border border-n7-blue/15 overflow-hidden p-10 md:p-14"
        >
          {/* Giant N7 watermark inside banner */}
          <div className="absolute right-0 top-0 bottom-0 flex items-center pointer-events-none overflow-hidden">
            <span className="font-display font-bold text-[200px] md:text-[280px] text-n7-blue/[0.06] leading-none -mr-10">
              N7
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display font-light text-3xl md:text-4xl text-white leading-tight">
                Take the full advantage of<br />going paper-less now.
              </h3>
              {description && (
                <p className="text-n7-muted text-xs mt-4 max-w-md leading-relaxed">{description}</p>
              )}
            </div>
            <div className="flex flex-wrap gap-4 md:justify-end">
              <motion.button whileHover={{ scale: 1.02 }} className="btn-secondary">
                Contact Us
              </motion.button>
              <motion.button whileHover={{ scale: 1.02 }} className="btn-primary">
                Request Demo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
