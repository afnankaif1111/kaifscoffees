// src/components/layout/Footer.tsx
import Link from 'next/link'
import { Instagram, Twitter, Youtube } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-kaif-800/30 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-kaif-400 to-kaif-600 flex items-center justify-center">
                <span className="text-[#0d0905] font-display font-bold text-sm">K</span>
              </div>
              <span className="font-display font-semibold text-cream-100">Kaif&apos;s Coffees</span>
            </div>
            <p className="text-cream-500 text-sm leading-relaxed">
              Premium coffee, gourmet burgers, and quick bites. Crafted with obsession, delivered with care.
            </p>
            <div className="flex gap-3 mt-5">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 glass rounded-xl flex items-center justify-center hover:border-kaif-500/50 transition-colors">
                  <Icon className="w-4 h-4 text-cream-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-display font-semibold text-cream-100 mb-4">Menu</h4>
            <ul className="space-y-2.5">
              {['Coffee', 'Burgers', 'Snacks', 'Desserts', 'Beverages'].map((item) => (
                <li key={item}>
                  <Link href={`/menu?category=${item.toLowerCase()}`} className="text-cream-500 text-sm hover:text-kaif-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-cream-100 mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', href: '#' },
                { label: 'Careers', href: '#' },
                { label: 'Press', href: '#' },
                { label: 'Contact', href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-cream-500 text-sm hover:text-kaif-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold text-cream-100 mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Privacy Policy', href: '#' },
                { label: 'Terms of Service', href: '#' },
                { label: 'Refund Policy', href: '#' },
                { label: 'Cookie Policy', href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-cream-500 text-sm hover:text-kaif-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-kaif-800/30 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream-600 text-xs">
            © 2024 Kaif&apos;s Coffees. All rights reserved. Made with ☕ in Mumbai.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-cream-600">FSSAI: 10024061000123</span>
            <span className="text-xs text-cream-600">GST: 27XXXXX1234X1ZX</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
