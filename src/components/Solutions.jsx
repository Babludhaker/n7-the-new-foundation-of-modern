import { motion } from 'framer-motion'
import { Database, Smartphone, Network, FileText, Briefcase, ArrowRight } from 'lucide-react'

const solutions = [
  {
    icon: Database,
    title: 'Core Banking CB7',
    desc: 'CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.',
  },
  {
    icon: Smartphone,
    title: 'Digital Banking N7',
    desc: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
  },
  {
    icon: Network,
    title: 'Open Banking',
    desc: 'Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.',
  },
  {
    icon: FileText,
    title: 'Loan Origination System',
    desc: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
  },
  {
    icon: Briefcase,
    title: 'Loan Management System',
    desc: 'N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients.',
    fullWidth: false,
  },
]

export default function Solutions() {
  return (
    <section id="solutions" className="relative py-24 overflow-hidden">
      <div className="n7-watermark text-[300px] -left-10 top-20 leading-none">N7</div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <h2 className="font-display font-light text-4xl md:text-5xl text-white leading-tight mb-6">
              All of our solutions are<br />tailor-made to your needs
            </h2>
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="btn-learn-more mt-4"
            >
              Request Demo
            </motion.button>
          </motion.div>

          {/* Right - First 2 cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.slice(0, 2).map((sol, i) => (
              <SolutionCard key={i} {...sol} index={i} />
            ))}
          </div>
        </div>

        {/* Bottom row of cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div></div>
          {solutions.slice(2, 4).map((sol, i) => (
            <SolutionCard key={i + 2} {...sol} index={i + 2} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div></div>
          <SolutionCard {...solutions[4]} index={4} />
          <div></div>
        </div>
      </div>
    </section>
  )
}

function SolutionCard({ icon: Icon, title, desc, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="gradient-border rounded-lg p-6 transition-all duration-300 group cursor-pointer relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-n7-blue/5 rounded-full blur-2xl group-hover:bg-n7-blue/15 transition-all duration-500" />

      <div className="relative">
        <div className="w-10 h-10 rounded-md bg-n7-blue/10 flex items-center justify-center mb-4 group-hover:bg-n7-blue/20 transition">
          <Icon size={18} className="text-n7-blue-bright" />
        </div>
        <h3 className="font-display font-semibold text-lg text-white mb-3">{title}</h3>
        <p className="text-n7-muted text-xs leading-relaxed mb-5">{desc}</p>
        <button className="text-[10px] tracking-widest uppercase text-n7-blue-bright flex items-center gap-1 group-hover:gap-2 transition-all font-semibold">
          Learn More <ArrowRight size={11} />
        </button>
      </div>
    </motion.div>
  )
}
