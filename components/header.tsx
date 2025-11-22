'use client'

import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-lg text-foreground">Audioson</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#produits" className="text-foreground hover:text-primary transition-colors text-sm">
              Produits
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition-colors text-sm">
              Services
            </a>
            <a href="#apropos" className="text-foreground hover:text-primary transition-colors text-sm">
              À Propos
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors text-sm">
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity font-medium text-sm">
              Prendre RDV
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t border-border pt-4">
            <a href="#produits" className="block text-foreground hover:text-primary transition-colors">
              Produits
            </a>
            <a href="#services" className="block text-foreground hover:text-primary transition-colors">
              Services
            </a>
            <a href="#apropos" className="block text-foreground hover:text-primary transition-colors">
              À Propos
            </a>
            <a href="#contact" className="block text-foreground hover:text-primary transition-colors">
              Contact
            </a>
            <button className="w-full px-6 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity font-medium mt-4">
              Prendre RDV
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
