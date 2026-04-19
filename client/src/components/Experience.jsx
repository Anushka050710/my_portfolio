import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiBriefcase } from 'react-icons/fi'

const experiences = [
  {
    role: 'Web Development Frontend Intern',
    company: 'UptoSkills',
    period: 'Jun 2025 – Aug 2025',
    type: 'Remote',
    color: 'var(--purple)',
    points: [
      'Architected responsive interfaces for chat systems and dashboards, improving user engagement by 25%.',
      'Refactored legacy codebases to improve maintainability, achieving a 30% reduction in page load times.',
      'Optimized UI components for cross-device accessibility, ensuring a seamless experience for 500+ daily users.',
    ],
  },
  {
    role: 'Software Development Intern',
    company: 'Infokriti Technologies',
    period: 'Jul 2024 – Aug 2024',
    type: 'Remote',
    color: 'var(--cyan)',
    points: [
      'Contributed to the full SDLC of software applications, ensuring robust design and error-free coding.',
      'Collaborated with cross-functional teams to resolve 15+ technical issues, improving system stability by 20%.',
      'Implemented efficient algorithms to optimize data processing, resulting in 40% faster execution.',
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="section" style={{ background: 'var(--bg2)' }}>
      <div className="container" ref={ref}>
        <motion.h2 className="section-title gradient-text"
          initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
          Experience
        </motion.h2>

        <div className="timeline">
          <div className="timeline__line" />
          {experiences.map((exp, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="timeline__item"
            >
              {/* Glowing dot */}
              <div className="timeline__dot" style={{
                background: exp.color,
                boxShadow: `0 0 0 3px var(--bg2), 0 0 16px ${exp.color}88`,
              }} />

              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                style={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '16px',
                  padding: '24px',
                  borderLeft: `3px solid ${exp.color}`,
                  position: 'relative', overflow: 'hidden',
                  transition: 'border-color 0.3s, background 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = exp.color + '88'; e.currentTarget.style.background = 'var(--card-hover)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--card)'; e.currentTarget.style.borderLeftColor = exp.color }}
              >
                {/* Subtle bg glow */}
                <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: exp.color, opacity: 0.04, pointerEvents: 'none' }} />

                <div className="exp__header">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <FiBriefcase size={14} style={{ color: exp.color }} />
                      <h3 className="exp__role">{exp.role}</h3>
                    </div>
                    <div className="exp__company" style={{ color: exp.color }}>{exp.company}</div>
                  </div>
                  <div className="exp__meta">
                    <div className="exp__period">{exp.period}</div>
                    <div className="exp__type">{exp.type}</div>
                  </div>
                </div>

                <ul className="exp__points">
                  {exp.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
