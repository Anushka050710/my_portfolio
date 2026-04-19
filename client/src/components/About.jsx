import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiBook, FiCode, FiUsers, FiZap } from 'react-icons/fi'

const education = [
  {
    degree: 'B.Tech in Computer Science',
    school: 'NIMS University, Jaipur',
    year: '2022 – 2026',
    score: 'CGPA: 8.2',
    subjects: 'DSA · OOP · OS · DBMS · Software Engineering',
  },
  {
    degree: 'Class 12 (CBSE)',
    school: 'Happy Valley School, Bhagalpur',
    year: '2021',
    score: '75%',
  },
  {
    degree: 'Class 10 (CBSE)',
    school: 'Dayanand Anglo Vedic Public School, Mathurapur',
    year: '2019',
    score: '90%',
  },
]

const tags = [
  { label: 'DSA', color: 'var(--purple)', icon: FiZap },
  { label: 'OOP', color: 'var(--cyan)', icon: FiCode },
  { label: 'Agile', color: 'var(--pink)', icon: FiUsers },
  { label: 'Open Source', color: 'var(--green)', icon: FiCode },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section">
      <div className="container" ref={ref}>
        <motion.h2 className="section-title gradient-text"
          initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
          About Me
        </motion.h2>

        <div className="about__grid">
          {/* Left: bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
            <p className="about__text">
              I'm a results-oriented Software Engineer with expertise in Full Stack Web Development using React.js, Node.js, and Python. I love architecting scalable user interfaces and optimizing backend performance.
            </p>
            <p className="about__text" style={{ marginTop: '16px' }}>
              Passionate about writing clean, maintainable code and solving complex algorithmic problems in Agile environments. I thrive in collaborative settings and enjoy contributing to open source.
            </p>

            <div className="abouttext">
              I'm a results-oriented Software Engineer with expertise in Full Stack Web Development using React.js, Node.js, and Python. I love architecting scalable user interfaces and optimizing backend performance.
            </p>
            <p className="about__text" style={{ marginTop: '16px' }}>
              Passionate about writing clean, maintainable code and solving complex algorithmic problems in Agile environments. I thrive in collaborative settings and enjoy contributing to open source.
            </p>
            <div className="about__tags">
              {tags.map(tag => (
                <span key={tag.label} className="tag" style={{ borderColor: tag.color, color: tag.color }}>
                  {tag.label}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.2)} animate={inView ? { opacity: 1, y: 0 } : {}}>
            <div className="edu__header">
              <FiBook size={18} />
              <span>Education</span>
            </div>
            {education.map((e, i) => (
              <div key={i} className="edu__card">
                <div className="edu__card-top">
                  <span className="edu__degree">{e.degree}</span>
                  <span className="edu__score">{e.score}</span>
                </div>
                <div className="edu__school">{e.school}</div>
                <div className="edu__year">{e.year}</div>
                {e.subjects && <div className="edu__subjects">{e.subjects}</div>}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
