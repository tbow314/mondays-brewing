'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

interface NavProps {
  onOpenAssistant: () => void
}

export function Nav({ onOpenAssistant }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { href: '#story', label: 'Our Story' },
    { href: '#beers', label: 'The Brews' },
    { href: '#locations', label: 'Taproom' },
    { href: '#locations', label: 'Locations' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-neutral-900/40 backdrop-blur-xl shadow-[0px_20px_40px_rgba(0,0,0,0.4)]">
      <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-7xl mx-auto">
        {/* Logo */}
        <a href="#" className="font-headline text-xl md:text-2xl uppercase tracking-tighter text-primary">
          Mondays Brewing
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center space-x-10">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-neutral-400 hover:text-white transition-colors font-headline italic tracking-tight text-lg"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onOpenAssistant}
            className="bg-primary/10 border border-primary/30 text-primary px-5 py-2 rounded-lg hover:bg-primary hover:text-on-primary transition-all duration-300 font-label text-xs tracking-widest uppercase"
          >
            Ask the Assistant
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-on-surface"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-neutral-900/95 backdrop-blur-xl px-6 py-6 flex flex-col gap-4 border-t border-outline-variant/20">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-neutral-400 hover:text-white transition-colors font-headline italic text-xl py-1"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { onOpenAssistant(); setMobileOpen(false) }}
            className="mt-2 bg-primary/10 border border-primary/30 text-primary px-5 py-3 rounded-lg hover:bg-primary hover:text-on-primary transition-all duration-300 font-label text-xs tracking-widest uppercase text-center"
          >
            Ask the Assistant
          </button>
        </div>
      )}
    </nav>
  )
}
