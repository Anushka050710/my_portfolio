import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skillGroups = [
  { title: 'Languages', color: 'var(--purple)', icon: '{ }', skills: ['C', 'C++', 'Python', 'JavaScript (ES6+)', 'PHP', 'HTML5', 'CSS3', 'SQL'] },
  { title: 'Frameworks & Libraries', color: 'var(--cyan)', icon: '⚛', skills: ['React.js', 'Node.js', 'Express.js', 'Redux', 'Tailwind CSS'] },
  { title: 'Databases', color: 'var(--pink)', icon: '🗄', skills: ['MySQL', 'MongoDB', 'SQLite', 'DB Normalization'] },
  { title: 'Tools & Platforms', color: 'var(--green)', icon: '⚙', skills: ['Git', 'GitHub', 'VS Code', 'REST APIs', 'Automation'] },
  { title: 'Data & Security', color: 'var(--orange)', icon: '🔐', skills: ['Data Visualization', 'Encryption Algorithms'] },
]

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg2)' }}>
      <div className="container" ref={ref}>
        <motion.h2 className="section-title gradient-text"
          initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
          Technical Skills
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {skillGroups.map((group, gi) => (
            <motion.div key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '14px',
                padding: '22px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.3s, transform 0.3s',
              }}
              whileHover={{ y: -4, borderColor: group.color + '55' }}
            >
              {/* Top accent line */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(to right, ${group.color}, transparent)` }} />

              {/* Subtle bg glow */}
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '80px', height: '80px', borderRadius: '50%', background: group.color, opacity: 0.04, pointerEvents: 'none' }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <span style={{ fontSize: '1rem' }}>{group.icon}</span>
                <h3 style={{ fontSize: '0.85rem', fontWeight: 600, color: group.color, fontFamily: 'Fira Code', letterSpacing: '0.03em' }}>
                  {group.title}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {group.skills.map(skill => (
                  <motion.span key={skill}
                    whileHover={{ scale: 1.06, backgroundColor: group.color, color: '#000', borderColor: group.color }}
                    style={{
                      padding: '4px 11px',
                      background: group.color + '10',
                      border: `1px solid ${group.color}28`,
                      borderRadius: '6px',
                      fontSize: '0.78rem',
                      color: 'var(--text)',
                      cursor: 'default',
                      transition: 'all 0.18s',
                      fontFamily: 'Fira Code',
                    }}>
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
