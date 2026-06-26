import { CubeIcon, ChevronRightIcon } from './icons'

const FOOTER_COLS = [
  {
    heading: 'Product',
    links: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  },
  {
    heading: 'Developers',
    links: ['Documentation', 'API Reference', 'SDKs', 'Status'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Security', 'Cookies'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-nocturnal" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top: logo + tagline + columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 pb-12 border-b border-arctic/10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <a href="/" className="inline-flex items-center gap-2 group mb-4" aria-label="NeuraFlow home">
              <span className="w-7 h-7 rounded-md bg-forsythia flex items-center justify-center flex-shrink-0 group-hover:bg-saffron transition-colors" style={{ transitionDuration: 'var(--dur-micro)' }}>
                <CubeIcon className="w-4 h-4 text-noir" />
              </span>
              <span className="font-mono font-bold text-base text-arctic">NeuraFlow</span>
            </a>
            <p className="font-sans text-sm text-arctic/50 leading-relaxed max-w-xs">
              The AI automation platform built for teams that refuse to wait.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <nav key={col.heading} aria-labelledby={`footer-${col.heading}`}>
              <h3
                id={`footer-${col.heading}`}
                className="font-mono text-xs font-bold text-arctic/40 uppercase tracking-widest mb-4"
              >
                {col.heading}
              </h3>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans text-sm text-arctic/60 hover:text-arctic flex items-center gap-1 group transition-colors"
                      style={{ transitionDuration: 'var(--dur-micro)' }}
                    >
                      <ChevronRightIcon className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all flex-shrink-0" style={{ transitionDuration: 'var(--dur-micro)' }} />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-arctic/30">
            © {new Date().getFullYear()} NeuraFlow, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
              <a
                key={social}
                href="#"
                className="font-sans text-xs text-arctic/30 hover:text-arctic/60 transition-colors"
                style={{ transitionDuration: 'var(--dur-micro)' }}
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
