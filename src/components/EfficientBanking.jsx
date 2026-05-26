import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const features = [
  'Customer On-Boarding',
  'Managing deposits and withdrawals',
  'Transaction management',
  'Interest Calculation',
  'Payments processing (cash, cheques, mandates, NEFT, RTGS etc.)',
  'CRM Activities',
  'Configuring New Banking Products',
  'Loan disbursal and Loan management',
  'Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.',
]

export default function EfficientBanking() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Reports image mockup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-n7-blue/10 blur-3xl" />
            <div className="relative bg-gradient-to-br from-n7-card to-n7-surface rounded-2xl border border-n7-blue/20 shadow-2xl p-5">
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-n7-bg/50 rounded p-3 border border-n7-border/30">
                    <div className="text-lg font-bold text-n7-blue-bright">{i * 215}</div>
                    <div className="h-1 bg-n7-border rounded mt-2" />
                  </div>
                ))}
              </div>
              <div className="bg-n7-bg/50 rounded p-4 border border-n7-border/30 h-40 flex items-end gap-1">
                {[35, 50, 30, 70, 45, 85, 40, 60, 75, 55, 90, 65].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.04 }}
                    className="flex-1 bg-gradient-to-t from-n7-blue/80 to-n7-blue-bright rounded-t"
                  />
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-n7-bg/50 rounded p-3 border border-n7-border/30">
                    <div className="h-1.5 bg-n7-border rounded w-3/4 mb-2" />
                    <div className="h-1 bg-n7-border/50 rounded w-1/2" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display font-light text-3xl md:text-4xl text-white leading-tight mb-3">
              Run a more efficient, flexible, and digitally<br />
              connected corebanking system
            </h2>
            <p className="text-n7-muted text-xs mb-8">What you will get:</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-start gap-2"
                >
                  <div className="mt-0.5 w-4 h-4 rounded-sm bg-n7-blue/20 flex items-center justify-center flex-shrink-0">
                    <Check size={10} className="text-n7-blue-bright" />
                  </div>
                  <span className="text-n7-muted text-xs leading-relaxed">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
