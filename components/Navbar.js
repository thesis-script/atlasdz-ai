'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'الرئيسية', labelFr: 'Accueil' },
  { href: '/chat', label: 'Atlas Chat', labelFr: 'Atlas Chat' },
  { href: '/documents', label: 'الوثائق', labelFr: 'Documents' },
  { href: '/dashboard', label: 'لوحة التحكم', labelFr: 'Dashboard' },
  { href: '/api-docs', label: 'الواجهات البرمجية', labelFr: 'APIs' },
  { href: '/about', label: 'حول المنصة', labelFr: 'À propos' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="glass-nav fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="hexagon w-10 h-11 bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center animate-pulse-gold">
                <span className="text-navy-950 font-bold text-xs font-syne">AI</span>
              </div>
            </div>
            <div>
              <div className="text-gold font-syne font-bold text-lg leading-none">AtlasDZ</div>
              <div className="text-gray-500 text-xs font-dm">الذكاء الاصطناعي السيادي</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-dm transition-all duration-200 ${
                  pathname === link.href
                    ? 'bg-gold/10 text-gold border border-gold/30'
                    : 'text-gray-400 hover:text-gold hover:bg-gold/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="btn-ghost px-4 py-2 rounded-lg text-sm">
              تسجيل الدخول
            </button>
            <button className="btn-gold px-4 py-2 rounded-lg text-sm">
              ابدأ مجاناً
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-gray-400 hover:text-gold"
          >
            <div className="space-y-1.5">
              <span className={`block w-6 h-0.5 bg-current transition-all ${open ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-current transition-all ${open ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-current transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-navy-900 border-t border-navy-600 px-4 py-4 space-y-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm transition-colors ${
                pathname === link.href ? 'bg-gold/10 text-gold' : 'text-gray-400 hover:text-gold'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex gap-2 pt-3 border-t border-navy-600">
            <button className="btn-ghost flex-1 py-2 rounded-lg text-sm">تسجيل الدخول</button>
            <button className="btn-gold flex-1 py-2 rounded-lg text-sm">ابدأ مجاناً</button>
          </div>
        </div>
      )}
    </nav>
  )
}
