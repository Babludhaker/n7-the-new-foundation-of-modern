import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-n7-bg/70 border-b border-n7-border/30"
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-2xl text-n7-blue-bright tracking-tight">N7</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-n7-muted">
          <a href="#solutions" className="hover:text-white transition">Solutions</a>
          <a href="#banking" className="hover:text-white transition">N7 Banking</a>
          <a href="#case-studies" className="hover:text-white transition">Case Studies</a>
          <a href="#insights" className="hover:text-white transition">Insights</a>
        </div>
        <button className="btn-primary text-[10px] py-2 px-4">Request Demo</button>
      </div>
    </motion.nav>
  )
}
