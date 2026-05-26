import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Solutions from './components/Solutions'
import CloudBanking from './components/CloudBanking'
import EfficientBanking from './components/EfficientBanking'
import CTABanner from './components/CTABanner'
import MarqueeStrip from './components/MarqueeStrip'
import DigitalBanking from './components/DigitalBanking'
import Insights from './components/Insights'
import CaseStudies from './components/CaseStudies'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-n7-bg text-n7-text">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <CloudBanking />
        <EfficientBanking />
        <CTABanner description="CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations" />
        <MarqueeStrip />
        <DigitalBanking />
        <CTABanner description="N7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations" />
        <Insights />
        <CaseStudies />
        <CTABanner description="CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations" />
        <Footer />
      </main>
    </div>
  )
}
