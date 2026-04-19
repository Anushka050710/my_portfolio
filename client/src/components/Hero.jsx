import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const SOCIAL = [
  { icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:anushkakumari05100@gmail.com', label: 'Email' },
]

const TECH_TAGS = [
  { label: 'Full Stack Engineer', primary: true },
  { label: 'React.js', primary: false },
  { label: 'Node.js', primary: false },
  { label: 'Python', primary: false },
]

export default function Hero() {
  const particles = useMemo(() =>
    Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      duration: Math.random() * 12 + 8,
      delay: Math.random() * 6,
    })), [])

  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>

      {/* Background glow blobs */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 60% 50% at 15% 55%, rgba(168,85,247,0.1) 0%, transparent 70%),
          radial-gradient(ellipse 50% 40% at 85% 20%, rgba(34,211,238,0.08) 0%, transparent 70%),
          radial-gradient(ellipse 40% 40% at 50% 90%, rgba(236,72,153,0.05) 0%, transparent 70%)
        `,
      }} />

      {/* Subtle grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.025,
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Floating particles */}
      {particles.map(p => (
        <motion.div key={p.id}
          style={{
            position: 'absolute', left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size, borderRadius: '50%', pointerEvents: 'none',
            background: p.id % 3 === 0 ? 'var(--purple)' : p.id % 3 === 1 ? 'var(--cyan)' : 'var(--pink)',
          }}
          animate={{ y: [0, -28, 0], opacity: [0.12, 0.45, 0.12] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>

        {/* Available badge */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '36px' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '6px 18px',
            background: 'rgba(16,185,129,0.07)',
            border: '1px solid rgba(16,185,129,0.22)',
            borderRadius: '20px', fontSize: '0.78rem', color: 'var(--green)', fontWeight: 500,
          }}>
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 8px var(--green)', display: 'inline-block' }}
            />
            Available for opportunities
          </span>
        </motion.div>

        {/* Avatar with spinning ring */}
        <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
          <div style={{ position: 'relative', width: '148px', height: '148px' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', inset: '-3px', borderRadius: '50%',
                background: 'conic-gradient(from 0deg, var(--purple), var(--cyan), var(--pink), var(--purple))',
              }}
            />
            <div style={{
              position: 'absolute', inset: '2px', borderRadius: '50%',
              background: 'var(--bg)', zIndex: 1,
            }} />
            <img src="/avatar.jpg" alt="Anushka Kumari"
              style={{ position: 'absolute', inset: '5px', width: 'calc(100% - 10px)', height: 'calc(100% - 10px)', borderRadius: '50%', objectFit: 'cover', zIndex: 2 }}
            />
          </div>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          style={{ color: 'var(--cyan)', fontFamily: 'Fira Code', fontSize: '0.9rem', marginBottom: '12px', letterSpacing: '0.04em' }}>
          &gt; Hello, World! I'm
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)', fontWeight: 800, lineHeight: 1.05, marginBottom: '20px', letterSpacing: '-0.03em' }}>
          <span className="gradient-text">Anushka Kumari</span>
        </motion.h1>

        {/* Tech tags */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
          style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
          {TECH_TAGS.map(t => (
            <span key={t.label} style={{
              padding: '5px 14px',
              background: t.primary ? 'var(--purple-dim)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${t.primary ? 'rgba(168,85,247,0.3)' : 'var(--border-bright)'}`,
              borderRadius: '6px', fontSize: '0.8rem',
              color: t.primary ? 'var(--purple)' : 'var(--muted)',
              fontWeight: t.primary ? 600 : 400,
              fontFamily: t.primary ? 'Inter' : 'Fira Code',
            }}>
              {t.label}
            </span>
          ))}
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          style={{ maxWidth: '520px', margin: '0 auto 44px', color: 'var(--muted)', lineHeight: 1.75, fontSize: '0.975rem' }}>
          Results-oriented software engineer passionate about building scalable interfaces and clean, maintainable code.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }}
          style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '52px' }}>
          <Link to="projects" smooth duration={500} offset={-70}>
            <button
              style={{ padding: '13px 32px', background: 'linear-gradient(135deg, var(--purple), var(--cyan))', border: 'none', borderRadius: '10px', color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: '0.93rem', transition: 'all 0.2s', boxShadow: '0 4px 20px rgba(168,85,247,0.3)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(168,85,247,0.45)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(168,85,247,0.3)' }}
            >
              View Projects
            </button>
          </Link>
          <Link to="contact" smooth duration={500} offset={-70}>
            <button
              style={{ padding: '13px 32px', background: 'transparent', border: '1px solid var(--border-bright)', borderRadius: '10px', color: 'var(--text)', fontWeight: 600, cursor: 'pointer', fontSize: '0.93rem', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--purple)'; e.currentTarget.style.color = 'var(--purple)'; e.currentTarget.style.background = 'var(--purple-dim)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-bright)'; e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Contact Me
            </button>
          </Link>
        </motion.div>

        {/* Social icons */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
          style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          {SOCIAL.map(s => {
            const Icon = s.icon
            return (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                style={{
                  width: '42px', height: '42px', borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'var(--card)', border: '1px solid var(--border)',
                  color: 'var(--muted)', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--purple)'; e.currentTarget.style.color = 'var(--purple)'; e.currentTarget.style.background = 'var(--purple-dim)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.background = 'var(--card)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <Icon size={18} />
              </a>
            )
          })}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        style={{ position: 'absolute', bottom: '36px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
      >
        <span style={{ color: 'var(--muted)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>scroll</span>
        <div style={{ width: '22px', height: '36px', border: '1.5px solid var(--border-bright)', borderRadius: '11px', display: 'flex', justifyContent: 'center', paddingTop: '5px' }}>
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{ width: '3px', height: '7px', background: 'var(--purple)', borderRadius: '2px' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
