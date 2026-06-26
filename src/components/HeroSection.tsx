import { ArrowTrendingUpIcon, CubeIcon } from './icons'

const STATS = [
  { value: '200+', label: 'Integrations' },
  { value: '50ms',  label: 'Sync latency' },
  { value: '99.9%', label: 'Uptime SLA' },
]

export default function HeroSection() {
  return (
    <section
      className="relative bg-noir overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background grid decoration */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(241,246,244,1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(241,246,244,1) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      {/* Radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-20"
        style={{ background: 'radial-gradient(ellipse, #FFC801 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* CubeIcon hero decoration */}
      <div className="absolute top-12 right-12 opacity-5 hidden lg:block" aria-hidden="true">
        <CubeIcon className="w-64 h-64 text-forsythia" />
      </div>
      <div className="absolute bottom-8 left-8 opacity-5 hidden lg:block" aria-hidden="true">
        <CubeIcon className="w-32 h-32 text-mint" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-28 text-center">

        {/* Eyebrow */}
        <div className="hero-item inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-forsythia/30 bg-forsythia/10 mb-6">
          <ArrowTrendingUpIcon className="w-4 h-4 text-forsythia" />
          <span className="font-mono text-xs font-bold text-forsythia uppercase tracking-widest">
            AI-Powered Automation
          </span>
        </div>

        {/* H1 */}
        <h1
          id="hero-heading"
          className="hero-item font-mono font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-arctic leading-[1.05] tracking-tight mb-6 max-w-4xl mx-auto"
        >
          Automate Everything.{' '}
          <span className="text-forsythia">Scale Infinitely.</span>
        </h1>

        {/* Subtext */}
        <p className="hero-item font-sans text-base sm:text-lg md:text-xl text-arctic/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          NeuraFlow connects your data pipelines with AI precision — real-time sync,
          intelligent alerts, and 200+ enterprise integrations. Go from prototype
          to production in hours, not months.
        </p>

        {/* CTAs */}
        <div className="hero-item flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="#pricing"
            className="font-sans font-semibold text-sm px-7 py-3.5 rounded-xl bg-forsythia text-noir hover:bg-saffron transition-colors shadow-lg shadow-forsythia/25"
            style={{ transitionDuration: 'var(--dur-micro)' }}
          >
            Start for free
          </a>
          <a
            href="#features"
            className="font-sans font-semibold text-sm px-7 py-3.5 rounded-xl border border-arctic/20 text-arctic hover:border-arctic/40 hover:bg-white/5 transition-colors"
            style={{ transitionDuration: 'var(--dur-micro)' }}
          >
            See how it works →
          </a>
        </div>

        {/* Stat pills */}
        <div className="hero-item flex flex-col sm:flex-row items-center justify-center gap-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              <span className="font-mono font-bold text-xl text-forsythia">
                {stat.value}
              </span>
              <span className="font-sans text-sm text-arctic/50">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #F1F6F4)' }}
        aria-hidden="true"
      />
    </section>
  )
}
