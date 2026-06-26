'use client'

import { useState, useEffect } from 'react'
import { CubeIcon, SearchIcon, XMarkIcon } from './icons'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing',  href: '#pricing' },
  { label: 'Docs',     href: '#docs' },
  { label: 'Blog',     href: '#blog' },
]

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (drawerOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? 'bg-noir/95 backdrop-blur-md shadow-lg shadow-noir/20' : 'bg-noir'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 group" aria-label="NeuraFlow home">
              <span className="w-7 h-7 rounded-md bg-forsythia flex items-center justify-center flex-shrink-0 group-hover:bg-saffron transition-colors" style={{ transitionDuration: 'var(--dur-micro)' }}>
                <CubeIcon className="w-4 h-4 text-noir" />
              </span>
              <span className="font-mono font-bold text-lg text-arctic tracking-tight">
                NeuraFlow
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-sm font-medium text-arctic/70 hover:text-arctic px-3 py-2 rounded-md hover:bg-white/5 transition-colors"
                  style={{ transitionDuration: 'var(--dur-micro)' }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop actions */}
            <div className="hidden md:flex items-center gap-3">
              <button
                aria-label="Search"
                className="w-8 h-8 flex items-center justify-center text-arctic/60 hover:text-arctic rounded-md hover:bg-white/5 transition-colors"
                style={{ transitionDuration: 'var(--dur-micro)' }}
              >
                <SearchIcon className="w-5 h-5" />
              </button>
              <a
                href="#pricing"
                className="font-sans text-sm font-semibold px-4 py-2 rounded-lg bg-forsythia text-noir hover:bg-saffron transition-colors"
                style={{ transitionDuration: 'var(--dur-micro)' }}
              >
                Get Started
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 text-arctic"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <span className="w-5 h-px bg-current block" />
              <span className="w-5 h-px bg-current block" />
              <span className="w-3 h-px bg-current block self-start" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="absolute inset-0 bg-noir/80 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="mobile-drawer absolute right-0 top-0 h-full w-72 bg-noir border-l border-white/10 flex flex-col p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="font-mono font-bold text-lg text-arctic">NeuraFlow</span>
              <button
                aria-label="Close menu"
                onClick={() => setDrawerOpen(false)}
                className="w-8 h-8 flex items-center justify-center text-arctic/60 hover:text-arctic"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className="font-sans text-base font-medium text-arctic/80 hover:text-arctic px-3 py-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-auto pt-6 border-t border-white/10">
              <a
                href="#pricing"
                onClick={() => setDrawerOpen(false)}
                className="block text-center font-sans text-sm font-semibold px-4 py-3 rounded-lg bg-forsythia text-noir hover:bg-saffron transition-colors"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
