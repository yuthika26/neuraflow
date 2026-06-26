import { ArrowTrendingUpIcon, LinkIcon } from './icons'

const TESTIMONIALS = [
  {
    quote:
      'NeuraFlow cut our data pipeline setup from two weeks to a single afternoon. The real-time sync is genuinely sub-50ms — we measured it.',
    author: 'Priya Nair',
    role: 'Head of Data Engineering',
    company: 'Confluent Systems',
    metric: '14× faster setup',
    avatar: 'PN',
  },
  {
    quote:
      'We replaced four separate ETL tools with NeuraFlow. The Visual Builder means our non-technical team can now ship automations without filing a ticket.',
    author: 'Marcus Webb',
    role: 'CTO',
    company: 'Arkwright Labs',
    metric: '4 tools → 1 platform',
    avatar: 'MW',
  },
  {
    quote:
      'The audit trail alone justified the Enterprise tier. Every regulator who has asked us about our data lineage has walked away satisfied.',
    author: 'Soo-Jin Park',
    role: 'VP Compliance',
    company: 'Meridian Capital',
    metric: '100% audit coverage',
    avatar: 'SP',
  },
]

export default function SocialProof() {
  return (
    <section
      className="bg-arctic py-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="social-proof-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <ArrowTrendingUpIcon className="w-4 h-4 text-nocturnal/40" />
            <span className="font-mono text-xs font-bold text-nocturnal/40 uppercase tracking-widest">
              Social proof
            </span>
            <LinkIcon className="w-4 h-4 text-nocturnal/40" />
          </div>
          <h2
            id="social-proof-heading"
            className="font-mono font-bold text-3xl sm:text-4xl text-nocturnal mb-4"
          >
            Trusted by teams that move fast
          </h2>
          <p className="font-sans text-base text-nocturnal/60 max-w-lg mx-auto">
            From seed-stage startups to regulated financial institutions — NeuraFlow
            scales with the demands of the work.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.author}
              className="bg-mint rounded-2xl p-7 flex flex-col gap-5 border border-nocturnal/5 hover:border-forsythia/50 hover:shadow-lg hover:shadow-nocturnal/5 transition-all"
              style={{ transitionDuration: 'var(--dur-micro-max)' }}
            >
              {/* Metric badge */}
              <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-nocturnal/8 border border-nocturnal/10">
                <ArrowTrendingUpIcon className="w-3.5 h-3.5 text-nocturnal" />
                <span className="font-mono text-xs font-bold text-nocturnal">
                  {t.metric}
                </span>
              </div>

              {/* Quote */}
              <blockquote className="font-sans text-sm text-nocturnal/75 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-nocturnal/10">
                <div className="w-9 h-9 rounded-full bg-nocturnal flex items-center justify-center flex-shrink-0">
                  <span className="font-mono text-xs font-bold text-arctic">
                    {t.avatar}
                  </span>
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-nocturnal">
                    {t.author}
                  </p>
                  <p className="font-sans text-xs text-nocturnal/50">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom trust signal */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {['SOC 2 Type II', 'GDPR Compliant', 'ISO 27001', '99.9% SLA'].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-nocturnal/40">
              <div className="w-1.5 h-1.5 rounded-full bg-forsythia" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                {badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
