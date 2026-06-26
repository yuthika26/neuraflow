'use client'

import { useRef, useEffect, useState } from 'react'
import {
  CogIcon, ArrowPathIcon, ArrowTrendingUpIcon, CubeIcon,
  LinkIcon, ChevronRightIcon, ChevronDownIcon,
} from './icons'

const CARDS = [
  {
    icon: CogIcon,
    title: 'Neural Pipeline',
    desc: 'Automate complex data flows with AI-driven decision trees that adapt in real time.',
  },
  {
    icon: ArrowPathIcon,
    title: 'Real-Time Sync',
    desc: 'Sub-50ms data synchronisation across all connected nodes — no polling required.',
  },
  {
    icon: ArrowTrendingUpIcon,
    title: 'Smart Alerts',
    desc: 'Context-aware notifications that learn from your patterns and surface what matters.',
  },
  {
    icon: CubeIcon,
    title: 'Visual Builder',
    desc: 'Drag-and-drop workflow builder, zero code required. Ship automations in minutes.',
  },
  {
    icon: LinkIcon,
    title: 'Audit Trail',
    desc: 'Complete immutable log of every automation event for compliance and debugging.',
  },
  {
    icon: ChevronRightIcon,
    title: 'API Gateway',
    desc: 'Universal connector for 200+ enterprise integrations with one unified API surface.',
  },
]

export default function BentoAccordion() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const activeIndexRef = useRef<number>(0)
  const [openAccordion, setOpenAccordion] = useState<number>(0)
  const [activeBento, setActiveBento] = useState<number>(0)
  const [isMobile, setIsMobile] = useState<boolean>(false)

  // Sync layout on resize with debounce + context transfer
  useEffect(() => {
    let debounceTimer: ReturnType<typeof setTimeout>
    const section = sectionRef.current
    if (!section) return

    const observer = new ResizeObserver(() => {
      clearTimeout(debounceTimer)
      debounceTimer = setTimeout(() => {
        const mobile = section.offsetWidth < 768
        setIsMobile(mobile)
        // Context transfer: sync activeIndexRef to visible layout
        const idx = activeIndexRef.current
        if (mobile) {
          setOpenAccordion(idx)
        } else {
          setActiveBento(idx)
        }
      }, 50)
    })

    observer.observe(section)
    // Initial check
    const mobile = section.offsetWidth < 768
    setIsMobile(mobile)

    return () => {
      observer.disconnect()
      clearTimeout(debounceTimer)
    }
  }, [])

  function handleBentoEnter(i: number) {
    activeIndexRef.current = i
    setActiveBento(i)
  }

  function handleAccordionToggle(i: number) {
    const next = openAccordion === i ? -1 : i
    activeIndexRef.current = next >= 0 ? next : openAccordion
    setOpenAccordion(next)
  }

  return (
    <section
      id="features"
      ref={sectionRef}
      className="bg-arctic py-20 px-4 sm:px-6 lg:px-8"
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="font-mono text-xs font-bold text-nocturnal/50 uppercase tracking-widest block mb-3">
            Platform
          </span>
          <h2
            id="features-heading"
            className="font-mono font-bold text-3xl sm:text-4xl text-nocturnal mb-4"
          >
            Everything you need to automate at scale
          </h2>
          <p className="font-sans text-base text-nocturnal/60 max-w-xl mx-auto">
            Six integrated capabilities that work in concert — from pipeline orchestration
            to enterprise-grade audit trails.
          </p>
        </div>

        {/* Desktop Bento grid */}
        {!isMobile && (
          <div className="bento-grid" role="list">
            {CARDS.map((card, i) => {
              const Icon = card.icon
              return (
                <div
                  key={card.title}
                  role="listitem"
                  className={`bento-card bento-card-${i} bg-mint border-2 rounded-2xl p-6 cursor-pointer ${
                    activeBento === i ? 'bento-card active' : 'border-transparent'
                  }`}
                  onMouseEnter={() => handleBentoEnter(i)}
                  style={{ minHeight: i === 1 ? '280px' : '160px' }}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                    activeBento === i ? 'bg-forsythia text-noir' : 'bg-nocturnal/10 text-nocturnal'
                  }`}
                  style={{ transition: 'background-color var(--dur-micro) var(--ease-out)' }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-mono font-bold text-base text-nocturnal mb-2">
                    {card.title}
                  </h3>
                  <p className="font-sans text-sm text-nocturnal/60 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              )
            })}
          </div>
        )}

        {/* Mobile Accordion */}
        {isMobile && (
          <div className="flex flex-col gap-2" role="list">
            {CARDS.map((card, i) => {
              const Icon = card.icon
              const isOpen = openAccordion === i
              return (
                <div
                  key={card.title}
                  role="listitem"
                  className={`border-2 rounded-2xl overflow-hidden transition-colors ${
                    isOpen ? 'border-forsythia bg-mint' : 'border-transparent bg-mint/60'
                  }`}
                  style={{ transitionDuration: 'var(--dur-micro)' }}
                >
                  <button
                    className="w-full flex items-center justify-between px-5 py-4 text-left"
                    aria-expanded={isOpen}
                    aria-controls={`accordion-panel-${i}`}
                    id={`accordion-btn-${i}`}
                    onClick={() => handleAccordionToggle(i)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isOpen ? 'bg-forsythia text-noir' : 'bg-nocturnal/10 text-nocturnal'
                      }`}
                      style={{ transition: 'background-color var(--dur-micro) var(--ease-out)' }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono font-bold text-sm text-nocturnal">
                        {card.title}
                      </span>
                    </div>
                    <ChevronDownIcon
                      className={`w-5 h-5 text-nocturnal/50 accordion-chevron flex-shrink-0 ${isOpen ? 'open' : ''}`}
                    />
                  </button>
                  <div
                    id={`accordion-panel-${i}`}
                    role="region"
                    aria-labelledby={`accordion-btn-${i}`}
                    className={`accordion-panel ${isOpen ? 'open' : ''}`}
                  >
                    <p className="font-sans text-sm text-nocturnal/70 leading-relaxed px-5 pb-5 pt-1">
                      {card.desc}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
