import { motion } from 'framer-motion'
import { TrendingUp, Users, FileBarChart, Database, Activity } from 'lucide-react'

export default function CloudBanking() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display font-light text-4xl md:text-5xl text-white leading-tight mb-6">
              A complete cloud-based<br />core banking.
            </h2>
            <p className="text-n7-muted text-sm mb-8 max-w-md">
              Faster time to market with our cloud-based core banking services.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <motion.button whileHover={{ scale: 1.02 }} className="btn-primary">
                Request Demo
              </motion.button>
              <motion.button whileHover={{ scale: 1.02 }} className="btn-learn-more">
                Learn More
              </motion.button>
            </div>

            {/* Feature pills/items */}
            <div className="space-y-2 text-n7-muted text-sm">
              <div>Core Banking CB7</div>
              <div>Digital Banking N7</div>
              <div>Open Banking</div>
              <div>Loan Origination System</div>
              <div>Loan Management</div>
            </div>
          </motion.div>

          {/* Right - Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-n7-blue/10 blur-3xl rounded-3xl" />

            <div className="relative bg-gradient-to-br from-n7-card to-n7-surface rounded-2xl border border-n7-blue/20 shadow-2xl shadow-n7-blue/10 overflow-hidden">
              {/* Dashboard header */}
              <div className="border-b border-n7-border/50 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div className="text-[10px] text-n7-muted">AML Dashboard</div>
                <div className="w-12" />
              </div>

              {/* Stats cards */}
              <div className="p-5">
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { val: '450', label: 'Total Cases', color: 'text-n7-blue-bright' },
                    { val: '127', label: 'Pending', color: 'text-yellow-400' },
                    { val: '3', label: 'High Risk', color: 'text-red-400' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-n7-bg/50 rounded-lg p-3 border border-n7-border/30">
                      <div className={`text-2xl font-bold ${stat.color}`}>{stat.val}</div>
                      <div className="text-[9px] text-n7-muted mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Donut chart placeholder + bars */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-n7-bg/50 rounded-lg p-4 border border-n7-border/30 flex items-center justify-center h-32">
                    <div className="relative w-20 h-20">
                      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#1a2845" strokeWidth="4" />
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#1e7fff" strokeWidth="4" strokeDasharray="60 100" strokeLinecap="round" />
                        <circle cx="18" cy="18" r="14" fill="none" stroke="#3a9bff" strokeWidth="4" strokeDasharray="20 100" strokeDashoffset="-60" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>
                  <div className="bg-n7-bg/50 rounded-lg p-4 border border-n7-border/30 h-32 flex items-end gap-1">
                    {[40, 65, 35, 80, 55, 70, 45, 90].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.05 }}
                        className="flex-1 bg-gradient-to-t from-n7-blue to-n7-blue-bright rounded-t"
                      />
                    ))}
                  </div>
                </div>

                {/* Table rows */}
                <div className="space-y-2">
                  {[1, 2, 3].map((row) => (
                    <div key={row} className="flex items-center gap-3 py-2 border-b border-n7-border/20 last:border-0">
                      <div className="w-6 h-6 rounded-full bg-n7-blue/20" />
                      <div className="flex-1 h-1.5 bg-n7-border rounded" />
                      <div className="w-12 h-1.5 bg-n7-blue/40 rounded" />
                      <div className="w-8 h-1.5 bg-n7-border rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
