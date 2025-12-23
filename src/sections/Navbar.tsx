import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { FiMenu } from 'react-icons/fi'

const navItems = [
  { label: 'Home', to: 'home' },
  { label: 'Services', to: 'services' },
  { label: 'Tech Stack', to: 'tech' },
  { label: 'About', to: 'about' },
  { label: 'Contact', to: 'contact' },
]

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 border-b border-transparent ${
        isScrolled
          ? 'bg-[rgba(15,23,42,0.92)] shadow-lg shadow-black/40 backdrop-blur-xl border-white/5'
          : 'bg-gradient-to-b from-black/70 via-dark/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3 md:px-8 md:py-4">
        <div className="flex items-center gap-3">
          <img
            src="/sammunat-logo.png"
            alt="Sammunat LLC logo"
            className="h-9 w-9 rounded-full border border-white/10 object-contain shadow-glow-primary"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-[0.15em] text-primary">
              SAMMUNAT
            </span>
            <span className="text-xs font-medium uppercase text-slate-300">Web Studio</span>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
          {navItems.map((item) => (
            <ScrollLink
              key={item.to}
              to={item.to}
              smooth
              duration={500}
              offset={-80}
              className="group cursor-pointer text-slate-300 transition hover:text-white"
            >
              <span className="relative inline-block">
                {item.label}
                <span className="absolute inset-x-0 -bottom-1 mx-auto h-0.5 w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
              </span>
            </ScrollLink>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-glow-primary transition hover:-translate-y-0.5 hover:shadow-glow-accent"
          >
            Get Started
          </a>
        </nav>
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white ring-1 ring-white/10 md:hidden"
          onClick={() => setMobileOpen((s) => !s)}
          aria-label="Toggle navigation"
        >
          <FiMenu size={20} />
        </button>
      </div>
      {mobileOpen && (
        <div className="mx-auto w-full max-w-6xl px-5 pb-4 md:px-8 md:hidden">
          <div className="glass rounded-2xl p-4">
            <div className="grid gap-3 text-sm font-medium text-slate-200">
              {navItems.map((item) => (
                <ScrollLink
                  key={item.to}
                  to={item.to}
                  smooth
                  duration={500}
                  offset={-80}
                  className="cursor-pointer rounded-lg px-3 py-2 transition hover:bg-white/5"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </ScrollLink>
              ))}
              <a
                href="#contact"
                className="rounded-lg bg-white/10 px-3 py-2 text-center text-white transition hover:bg-white/15"
                onClick={() => setMobileOpen(false)}
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      )}
    </motion.header>
  )
}

export default Navbar

