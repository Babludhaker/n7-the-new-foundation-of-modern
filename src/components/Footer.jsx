import { motion } from 'framer-motion'

const offices = [
  {
    city: 'London',
    address: 'Loletta Infosystems Ltd – CB7, 28 Main Road Sunshindge TN24 8KH, England, United Kingdom',
  },
  {
    city: 'Dubai',
    address: 'Loletta Infosystems Ltd – CB7, Jumeirah Business, Cluster M, Jumeirah Lakes Towers, Dubai, United Arab Emirates',
  },
  {
    city: 'London',
    address: 'Loletta Infosystems Ltd – CB7 Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India',
  },
]

const linkGroups = [
  {
    title: 'Solutions',
    links: ['Core Banking CB7', 'Digital Banking N7', 'Open Banking', 'Loan Origination System', 'Loan Management System', 'Digital Transformation'],
  },
  {
    title: 'N7 Banking',
    links: ['About Us', 'Solutions', 'Contact', 'Company', 'Careers', 'Insights', 'Core Team', 'Brand Center'],
  },
  {
    title: 'Our Socials',
    links: ['LinkedIn'],
  },
]

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 overflow-hidden border-t border-n7-border/20">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
          {/* Giant N7 logo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <h2 className="font-display font-bold text-[140px] leading-none text-n7-blue-bright tracking-tighter">
              N7
            </h2>
          </motion.div>

          {/* Office addresses */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <h4 className="font-display font-semibold text-white text-sm mb-3">{office.city}</h4>
                <p className="text-n7-muted text-[11px] leading-relaxed">{office.address}</p>
              </motion.div>
            ))}
          </div>

          {/* Link columns */}
          <div className="lg:col-span-4 grid grid-cols-3 gap-6">
            {linkGroups.map((group, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <h4 className="font-display font-semibold text-white text-xs mb-3 uppercase tracking-wider">{group.title}</h4>
                <ul className="space-y-2">
                  {group.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="text-n7-muted text-[11px] hover:text-n7-blue-bright transition">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-n7-border/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-n7-dim text-[10px] text-center md:text-left">
            Copyright © Loletta Infosystems Limited — CB7 and N7 are trademarks of Loletta Infosystems Limited — Registered under the Companies Act, 2013 of India and registered with the Registrar of Companies.
          </p>
          <div className="flex gap-4 text-[10px] text-n7-dim">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
