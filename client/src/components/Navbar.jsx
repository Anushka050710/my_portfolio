import { useState, useEffect } from 'react'
import { Link } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

const links = ['about', 'skills', 'experience', 'projects', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const handler = () => { if (window.innerWidth > 640) setMenuOpen(false) }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`navbar ${scrolled || menuOpen ? 'navbar--scrolled' : ''}`}
      >
        <span className="navbar__logo">
          <span className="gradient-text">AK</span>
          <span style={{ color: 'var(--purple)' }}>.</span>
        </span>

        {/* Desktop links */}
        <div className="navbar__links" style={{ display: 'flex' }}>
          {links.map(l => (
            <Link
              key={l}
              to={l}
              smooth
              duration={500}
              offset={-70}
              spy
              className="navbar__link"
              activeClass="navbar__link--active"
            >
              {l}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: 'var(--text)',
            cursor: 'pointer',
            padding: '4px',
          }}
          className="navbar__hamburger"
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '60px',
              left: 0,
              right: 0,
              background: 'rgba(10,10,15,0.97)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid var(--border)',
              zIndex: 99,
              display: 'flex',
              flexDirection: 'column',
              padding: '16px 24px',
              gap: '16px',
            }}
          >
            {links.map(l => (
              <Link
                key={l}
                to={l}
                smooth
                duration={500}
                offset={-70}
                spy
                className="navbar__link"
                activeClass="navbar__link--active"
                onClick={() => setMenuOpen(false)}
                style={{ fontSize: '1rem', padding: '4px 0' }}
              >
                {l}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
