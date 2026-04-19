import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend, FiArrowRight } from 'react-icons/fi'

const contactLinks = [
  { icon: FiMail, label: 'anushkakumari05100@gmail.com', color: 'var(--purple)', href: 'mailto:anushkakumari05100@gmail.com', external: false },
  { icon: FiPhone, label: '+91-9339210070', color: 'var(--cyan)', href: 'tel:+919339210070', external: false },
  { icon: FiLinkedin, label: 'LinkedIn Profile', color: 'var(--pink)', href: 'https://linkedin.com', external: true },
  { icon: FiGithub, label: 'GitHub Profile', color: 'var(--green)', href: 'https://github.com', external: true },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('sent')
        setForm({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 3000)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container" ref={ref}>
        <motion.h2 className="section-title gradient-text"
          initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
          Get In Touch
        </motion.h2>

        <div className="contact__grid">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="contact__intro">
              I'm open to new opportunities, collaborations, or just a good tech conversation. Feel free to reach out — I'll get back to you soon.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {contactLinks.map((item, i) => {
                const Icon = item.icon
                return (
                  <a key={i} href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="contact__link"
                    style={{ textDecoration: 'none' }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = item.color
                      e.currentTarget.style.transform = 'translateX(6px)'
                      e.currentTarget.style.boxShadow = `0 4px 20px ${item.color}18`
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.transform = 'translateX(0)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <span style={{
                      width: '36px', height: '36px', borderRadius: '8px',
                      background: item.color + '15',
                      border: `1px solid ${item.color}30`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: item.color, flexShrink: 0,
                    }}>
                      <Icon size={16} />
                    </span>
                    <span style={{ flex: 1, fontSize: '0.875rem' }}>{item.label}</span>
                    <FiArrowRight size={14} style={{ color: 'var(--muted)', opacity: 0.5 }} />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="contact__form"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '28px',
            }}
          >
            <div style={{ marginBottom: '4px' }}>
              <label style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Name</label>
              <input className="form-input" name="name" placeholder="Your Name"
                value={form.name} onChange={handleChange}
                onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
                required />
            </div>
            <div style={{ marginBottom: '4px' }}>
              <label style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Email</label>
              <input className="form-input" name="email" type="email" placeholder="your@email.com"
                value={form.email} onChange={handleChange}
                onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
                required />
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Message</label>
              <textarea className="form-input form-textarea" name="message" placeholder="What's on your mind?"
                value={form.message} onChange={handleChange}
                onFocus={e => e.target.style.borderColor = 'var(--purple)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
                required />
            </div>

            <motion.button type="submit"
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
              disabled={status === 'sending'}
              className="btn-primary"
              style={{
                background: status === 'sent'
                  ? 'linear-gradient(135deg, var(--green), #059669)'
                  : 'linear-gradient(135deg, var(--purple), var(--cyan))',
                opacity: status === 'sending' ? 0.7 : 1,
                cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                boxShadow: status === 'sent' ? '0 4px 20px rgba(16,185,129,0.3)' : '0 4px 20px rgba(168,85,247,0.25)',
                marginTop: '4px',
              }}
            >
              <FiSend size={15} />
              {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message Sent!' : 'Send Message'}
            </motion.button>

            {status === 'error' && (
              <p className="form-error">Failed to send. Please try again.</p>
            )}
          </motion.form>
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}
          className="footer"
        >
          Designed & built by{' '}
          <span className="gradient-text" style={{ fontWeight: 600 }}>Anushka Kumari</span>
          {' '}· {new Date().getFullYear()}
        </motion.div>
      </div>
    </section>
  )
}
