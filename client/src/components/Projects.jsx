import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
  {
    title: 'Quipo-App',
    subtitle: 'B2B Grocery Service',
    year: '2023',
    color: 'var(--purple)',
    description: 'A B2B grocery service website displaying product recommendations based on analyzed customer behavior.',
    points: [
      'Implemented logic to analyze repetitive buying patterns, driving a 15% increase in potential sales.',
      'Built a fully responsive layout using HTML, CSS, and JavaScript for optimal viewing on all devices.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Full Stack'],
    github: '#',
  },
  {
    title: 'CRM Tool',
    subtitle: 'Customer Relationship Management',
    year: '2024',
    color: 'var(--cyan)',
    description: 'A command-line CRM application for efficient customer management, reducing data retrieval time by 50%.',
    points: [
      'Implemented robust CRUD functionality (Add, View, Search, Update, Delete) via a user-friendly menu system.',
      'Designed a normalized database schema to manage essential fields like name, email, and phone.',
    ],
    tags: ['Python', 'SQLite', 'CLI', 'CRUD'],
    github: '#',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="section">
      <div className="container" ref={ref}>
        <motion.h2 className="section-title gradient-text"
          initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
          Projects
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {projects.map((p, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '28px',
                display: 'flex', flexDirection: 'column',
                position: 'relative', overflow: 'hidden',
                transition: 'border-color 0.3s, box-shadow 0.3s',
              }}
              whileHover={{ y: -6, boxShadow: `0 24px 48px ${p.color}18`, borderColor: p.color + '44' }}
            >
              {/* Top gradient bar */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(to right, ${p.color}, transparent)` }} />

              {/* Background glow */}
              <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', borderRadius: '50%', background: p.color, opacity: 0.04, pointerEvents: 'none' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.15rem', color: p.color, letterSpacing: '-0.01em' }}>{p.title}</h3>
                  <div style={{ color: 'var(--muted)', fontSize: '0.78rem', marginTop: '3px', fontFamily: 'Fira Code' }}>{p.subtitle}</div>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span style={{ color: 'var(--muted)', fontSize: '0.75rem', fontFamily: 'Fira Code', background: 'rgba(255,255,255,0.04)', padding: '3px 8px', borderRadius: '4px', border: '1px solid var(--border)' }}>{p.year}</span>
                  <a href={p.github} target="_blank" rel="noreferrer"
                    style={{ color: 'var(--muted)', transition: 'color 0.2s, transform 0.2s', display: 'flex' }}
                    onMouseEnter={e => { e.currentTarget.style.color = p.color; e.currentTarget.style.transform = 'scale(1.15)' }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.transform = 'scale(1)' }}>
                    <FiGithub size={17} />
                  </a>
                </div>
              </div>

              <p style={{ color: 'var(--muted)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '14px' }}>
                {p.description}
              </p>

              <ul style={{ paddingLeft: '16px', marginBottom: '20px', flex: 1 }}>
                {p.points.map((pt, j) => (
                  <li key={j} style={{ color: 'var(--muted)', fontSize: '0.83rem', lineHeight: 1.7, marginBottom: '5px' }}>
                    {pt}
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '3px 10px',
                    background: p.color + '12',
                    border: `1px solid ${p.color}35`,
                    borderRadius: '5px',
                    fontSize: '0.75rem',
                    color: p.color,
                    fontFamily: 'Fira Code',
                    fontWeight: 500,
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
