'use client'

import { useRef, useCallback } from 'react'
import {
  ChartPieIcon, CubeIcon, ChevronDownIcon, ChevronRightIcon,
} from './icons'
import {
  PRICING_MATRIX, TARIFFS, SYMBOLS,
  type Currency,
} from '../data/pricing'

const CURRENCIES: Currency[] = ['USD', 'INR', 'EUR']

export default function PricingSection() {
  // ISOLATION: direct DOM text node mutation, no state lift
  const currencyRef  = useRef<Currency>('USD')
  const isAnnualRef  = useRef<boolean>(false)

  const starterPriceRef    = useRef<HTMLSpanElement>(null)
  const proPriceRef        = useRef<HTMLSpanElement>(null)
  const enterprisePriceRef = useRef<HTMLSpanElement>(null)

  const currencySymbolRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null])
  const currencyLabelRef   = useRef<HTMLSpanElement>(null)
  const dropdownRef        = useRef<HTMLDivElement>(null)

  // ISOLATION: direct DOM text node mutation, no state lift
  const updatePrices = useCallback(() => {
    const currency = currencyRef.current
    const annual   = isAnnualRef.current
    const tariff   = TARIFFS[currency]
    const discount = annual ? 0.8 : 1
    const symbol   = SYMBOLS[currency]

    const refs = [starterPriceRef, proPriceRef, enterprisePriceRef]
    const plans = [PRICING_MATRIX.starter, PRICING_MATRIX.pro, PRICING_MATRIX.enterprise]

    refs.forEach((ref, i) => {
      if (ref.current) {
        const price = Math.round(plans[i].base_usd * tariff * discount)
        ref.current.innerText = `${symbol}${price}`
      }
    })

    // Update symbol spans for each card
    currencySymbolRefs.current.forEach((ref) => {
      if (ref) ref.innerText = symbol
    })

    if (currencyLabelRef.current) {
      currencyLabelRef.current.innerText = currency
    }
  }, [])

  const handleCurrencyChange = useCallback((c: Currency) => {
    currencyRef.current = c
    updatePrices()
    if (dropdownRef.current) dropdownRef.current.removeAttribute('data-open')
  }, [updatePrices])

  const handleAnnualToggle = useCallback((val: boolean) => {
    isAnnualRef.current = val
    updatePrices()
  }, [updatePrices])

  const toggleDropdown = useCallback(() => {
    if (!dropdownRef.current) return
    if (dropdownRef.current.hasAttribute('data-open')) {
      dropdownRef.current.removeAttribute('data-open')
    } else {
      dropdownRef.current.setAttribute('data-open', '')
    }
  }, [])

  const plans = [
    {
      key: 'starter',
      data: PRICING_MATRIX.starter,
      priceRef: starterPriceRef,
      symIdx: 0,
      icon: null,
      highlight: false,
      badge: null,
      desc: 'For individuals and small teams getting started with automation.',
      ctaLabel: 'Start free',
      ctaStyle: 'border border-nocturnal/20 text-nocturnal hover:bg-nocturnal hover:text-arctic',
    },
    {
      key: 'pro',
      data: PRICING_MATRIX.pro,
      priceRef: proPriceRef,
      symIdx: 1,
      icon: ChartPieIcon,
      highlight: true,
      badge: 'Most Popular',
      desc: 'For growing teams that need advanced analytics and collaboration.',
      ctaLabel: 'Get Pro',
      ctaStyle: 'bg-noir text-arctic hover:bg-nocturnal',
    },
    {
      key: 'enterprise',
      data: PRICING_MATRIX.enterprise,
      priceRef: enterprisePriceRef,
      symIdx: 2,
      icon: null,
      highlight: false,
      badge: null,
      desc: 'For organizations that need unlimited scale, compliance, and dedicated support.',
      ctaLabel: 'Contact sales',
      ctaStyle: 'border border-forsythia/50 text-forsythia hover:bg-forsythia hover:text-noir',
    },
  ]

  return (
    <section
      id="pricing"
      className="bg-noir py-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs font-bold text-arctic/40 uppercase tracking-widest block mb-3">
            Pricing
          </span>
          <h2
            id="pricing-heading"
            className="font-mono font-bold text-3xl sm:text-4xl text-arctic mb-4"
          >
            Simple, transparent pricing
          </h2>
          <p className="font-sans text-base text-arctic/50 max-w-lg mx-auto">
            Scale up or down at any time. No hidden fees. No surprise bills.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          {/* Billing toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              className="font-sans text-sm font-medium px-4 py-2 rounded-lg text-arctic bg-white/10 transition-colors"
              onClick={() => handleAnnualToggle(false)}
              style={{ transitionDuration: 'var(--dur-micro)' }}
            >
              Monthly
            </button>
            <button
              className="font-sans text-sm font-medium px-4 py-2 rounded-lg text-arctic/60 hover:text-arctic transition-colors flex items-center gap-2"
              onClick={() => handleAnnualToggle(true)}
              style={{ transitionDuration: 'var(--dur-micro)' }}
            >
              Annual
              <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-forsythia text-noir">
                Save 20%
              </span>
            </button>
          </div>

          {/* Currency dropdown */}
          <div className="relative">
            <button
              onClick={toggleDropdown}
              className="flex items-center gap-2 font-sans text-sm font-medium px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-arctic hover:bg-white/10 transition-colors"
              aria-haspopup="listbox"
              aria-label="Select currency"
              style={{ transitionDuration: 'var(--dur-micro)' }}
            >
              <span ref={currencyLabelRef}>USD</span>
              <ChevronDownIcon className="w-4 h-4 text-arctic/50" />
            </button>
            <div
              ref={dropdownRef}
              className="absolute right-0 mt-1 w-28 rounded-xl bg-noir border border-white/15 shadow-xl z-20 overflow-hidden"
              style={{ display: 'none' }}
              onMouseLeave={() => dropdownRef.current?.removeAttribute('data-open')}
              role="listbox"
              aria-label="Currency options"
            >
              {CURRENCIES.map((c) => (
                <button
                  key={c}
                  role="option"
                  className="w-full text-left font-sans text-sm px-4 py-2.5 text-arctic/70 hover:text-arctic hover:bg-white/5 transition-colors"
                  onClick={() => handleCurrencyChange(c)}
                  style={{ transitionDuration: 'var(--dur-micro)' }}
                >
                  {SYMBOLS[c]} {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hack: show dropdown via CSS data-open attr */}
        <style>{`
          [data-open] { display: block !important; }
        `}</style>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <article
                key={plan.key}
                aria-labelledby={`plan-${plan.key}-title`}
                className={`relative rounded-2xl p-7 flex flex-col ${
                  plan.highlight
                    ? 'bg-forsythia text-noir shadow-2xl shadow-forsythia/30 scale-[1.02]'
                    : 'bg-white/5 border border-white/10 text-arctic'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 font-mono text-xs font-bold px-3 py-1 rounded-full bg-noir text-forsythia border border-forsythia/30 whitespace-nowrap">
                    {plan.badge}
                  </span>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3
                      id={`plan-${plan.key}-title`}
                      className={`font-mono font-bold text-lg mb-1 ${plan.highlight ? 'text-noir' : 'text-arctic'}`}
                    >
                      {plan.data.label}
                    </h3>
                    <p className={`font-sans text-xs leading-relaxed ${plan.highlight ? 'text-noir/70' : 'text-arctic/50'}`}>
                      {plan.desc}
                    </p>
                  </div>
                  {Icon && (
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ml-3 ${
                      plan.highlight ? 'bg-noir/10' : 'bg-forsythia/10'
                    }`}>
                      <Icon className={`w-5 h-5 ${plan.highlight ? 'text-noir' : 'text-forsythia'}`} />
                    </div>
                  )}
                </div>

                {/* Price */}
                <div className="mb-6">
                  <span
                    ref={plan.priceRef}
                    className={`font-mono font-bold text-4xl ${plan.highlight ? 'text-noir' : 'text-arctic'}`}
                  >
                    ${plan.data.base_usd}
                  </span>
                  <span className={`font-sans text-sm ml-1 ${plan.highlight ? 'text-noir/60' : 'text-arctic/40'}`}>
                    / month
                  </span>
                </div>

                {/* Features */}
                <ul className="flex-1 flex flex-col gap-2.5 mb-7">
                  {plan.data.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <ChevronRightIcon
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.highlight ? 'text-noir/60' : 'text-forsythia'}`}
                      />
                      <span className={`font-sans text-sm ${plan.highlight ? 'text-noir/80' : 'text-arctic/70'}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#"
                  className={`block text-center font-sans font-semibold text-sm px-5 py-3 rounded-xl transition-colors ${plan.ctaStyle}`}
                  style={{ transitionDuration: 'var(--dur-micro)' }}
                >
                  {plan.ctaLabel}
                </a>
              </article>
            )
          })}
        </div>

        {/* Trust line */}
        <p className="text-center font-sans text-xs text-arctic/30 mt-8">
          All plans include a 14-day free trial · No credit card required · Cancel any time
        </p>
      </div>
    </section>
  )
}
