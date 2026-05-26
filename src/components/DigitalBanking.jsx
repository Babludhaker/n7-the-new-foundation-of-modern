import { motion } from 'framer-motion'
import { Check, User, Settings, HelpCircle, LogOut, CreditCard } from 'lucide-react'

export default function DigitalBanking() {
  return (
    <section id="banking" className="relative py-24 overflow-hidden bg-gradient-to-b from-n7-bg via-[#f7f9fc] to-[#f7f9fc] text-n7-bg">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display font-light text-4xl md:text-5xl text-n7-bg leading-tight mb-4">
              Digital banking<br />out-of-the-box
            </h2>
            <p className="text-gray-600 text-sm mb-6 max-w-md">
              N7 helps your financial institution improve the client experience, automate and optimize procedures.
            </p>
            <div className="flex gap-3">
              <motion.button whileHover={{ scale: 1.02 }} className="btn-primary">Request Demo</motion.button>
              <button className="text-[10px] tracking-widest uppercase text-gray-700 font-semibold px-4 py-3 border border-gray-300 rounded">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>

        {/* Phone 1 + Description */}
        <PhoneSection
          align="left"
          phone={<Phone1 />}
          title="Fully compliant with regulatory requirement"
          desc="The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational risk protocols and procedures."
          points={[
            'Pre-Integrated Security System',
            'Fully Compliant With Regulatory Requirement',
            'Digitally Connected Core',
          ]}
        />

        {/* Phone 2 + Description */}
        <PhoneSection
          align="right"
          phone={<Phone2 />}
          title="No legacy IT systems"
          desc="Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance."
          points={[
            'Adaptive & Intelligent API monetization',
            'Ambient User Experience',
            'Cloud-native With lower TCO',
          ]}
        />

        {/* Phone 3 + Description */}
        <PhoneSection
          align="left"
          phone={<Phone3 />}
          title="No traditional branches"
          desc="Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimizing operational costs for a seamless branchless experience."
          points={[
            'Branchless E-Paperless Banking',
            'Digital Transformation Capability',
            'Optimized, Adaptable and Scalable',
          ]}
        />
      </div>
    </section>
  )
}

function PhoneSection({ align, phone, title, desc, points }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 ${align === 'right' ? 'lg:flex-row-reverse' : ''}`}
    >
      <div className={`${align === 'right' ? 'lg:order-2' : ''} flex justify-center`}>
        {phone}
      </div>
      <div className={`${align === 'right' ? 'lg:order-1' : ''}`}>
        <h3 className="font-display font-semibold text-2xl text-n7-bg mb-4">{title}</h3>
        <p className="text-gray-600 text-sm mb-6 max-w-md leading-relaxed">{desc}</p>
        <div className="space-y-3">
          {points.map((p, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-n7-blue flex items-center justify-center flex-shrink-0">
                <Check size={11} className="text-white" strokeWidth={3} />
              </div>
              <span className="text-gray-800 text-sm">{p}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function PhoneFrame({ children }) {
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-n7-blue/10 blur-3xl rounded-3xl" />
      <div className="relative w-64 h-[520px] bg-n7-bg rounded-[40px] border-[10px] border-n7-bg shadow-2xl overflow-hidden">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-n7-bg rounded-full z-10" />
        <div className="w-full h-full bg-gradient-to-br from-n7-surface to-n7-card overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  )
}

function Phone1() {
  return (
    <PhoneFrame>
      <div className="p-5 pt-10 h-full">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-n7-blue/40" />
          <div className="text-[10px] text-white">Test Kross</div>
        </div>
        <div className="bg-n7-blue/10 rounded-xl p-4 mb-4">
          <div className="text-[9px] text-n7-muted">Available Balance</div>
          <div className="text-white text-lg font-bold mt-1">$42,295.00 USD</div>
        </div>
        <div className="flex gap-2 mb-3">
          {['Send', 'Receive', 'Pay'].map((b) => (
            <div key={b} className="flex-1 bg-n7-blue text-white text-[8px] py-2 rounded text-center font-semibold">{b}</div>
          ))}
        </div>
        <div className="text-[9px] text-n7-muted mb-2">Recent activity</div>
        {[
          { name: 'Apple Store', amt: '-$42.00', icon: '🍎' },
          { name: 'Spotify', amt: '-$9.99', icon: '🎵' },
          { name: 'Salary', amt: '+$3,200', icon: '💼' },
          { name: 'Amazon', amt: '-$125.50', icon: '📦' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2 py-1.5">
            <div className="w-6 h-6 rounded-full bg-n7-blue/20 flex items-center justify-center text-[10px]">{item.icon}</div>
            <div className="flex-1 text-[9px] text-white">{item.name}</div>
            <div className="text-[9px] text-n7-muted">{item.amt}</div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  )
}

function Phone2() {
  return (
    <PhoneFrame>
      <div className="p-5 pt-10 h-full">
        <div className="text-[10px] text-white mb-2">Account Overview</div>
        <div className="text-white text-lg font-bold mb-3">$8,295.00 USD</div>
        <div className="flex items-end gap-1 h-24 mb-4">
          {[60, 80, 40, 90, 55].map((h, i) => (
            <div key={i} className="flex-1 bg-gradient-to-t from-n7-blue to-n7-blue-bright rounded-t" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-n7-bg/50 rounded p-2">
            <div className="text-[8px] text-n7-muted">In</div>
            <div className="text-[10px] text-white font-semibold">$415.00</div>
          </div>
          <div className="bg-n7-bg/50 rounded p-2">
            <div className="text-[8px] text-n7-muted">Out</div>
            <div className="text-[10px] text-white font-semibold">$245.00</div>
          </div>
        </div>
        <div className="text-[9px] text-n7-muted mb-2">Recent activity</div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2 py-1.5">
            <div className="w-6 h-6 rounded-full bg-n7-blue/20" />
            <div className="flex-1">
              <div className="h-1 bg-white/30 rounded w-3/4 mb-1" />
              <div className="h-0.5 bg-white/20 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </PhoneFrame>
  )
}

function Phone3() {
  return (
    <PhoneFrame>
      <div className="p-5 pt-10 h-full">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-full bg-n7-blue/40 mb-2 border-2 border-n7-blue" />
          <div className="text-[11px] text-white font-semibold">Toni Kross</div>
          <div className="text-[8px] text-n7-muted">Premium Member</div>
        </div>

        <div className="space-y-2">
          {[
            { icon: User, label: 'Profile setting' },
            { icon: Settings, label: 'Settings' },
            { icon: HelpCircle, label: 'Support' },
            { icon: LogOut, label: 'Sign out' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-2.5 px-3 bg-n7-bg/30 rounded-lg">
              <item.icon size={14} className="text-n7-blue-bright" />
              <span className="text-[10px] text-white flex-1">{item.label}</span>
              <span className="text-n7-muted text-[10px]">›</span>
            </div>
          ))}
        </div>

        {/* Bottom nav */}
        <div className="absolute bottom-3 left-5 right-5 flex justify-around bg-n7-bg/50 rounded-xl py-2">
          {['🏠', '💳', '📊', '👤'].map((i, idx) => (
            <div key={idx} className={`text-sm ${idx === 3 ? 'opacity-100' : 'opacity-50'}`}>{i}</div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  )
}
