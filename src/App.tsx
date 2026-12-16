import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Download,
  GraduationCap, Mail, Moon, MousePointer2, Phone, Send,
  Sun,
} from 'lucide-react'
import './App.css'

const projects = [
  { title: 'AstroNav AI', category: 'AI', description: 'AI-powered satellite navigation and collision prevention with optimal path selection.', tech: ['Java', 'AI/ML'] },
  { title: 'SmartAtten', category: 'Full Stack', description: 'Smart attendance management system for streamlined tracking and reporting.', tech: ['React', 'Node.js', 'MongoDB'] },
  { title: 'WonderTrust', category: 'Full Stack', description: 'A travel platform for discovering places across different cities.', tech: ['React', 'Node.js'] },
  { title: 'QR Restaurant Scanner', category: 'Full Stack', description: 'Digital menu, QR ordering, real-time tracking and owner dashboard.', tech: ['React', 'Node.js', 'MongoDB'] },
  { title: 'Dice Dare Ludo', category: 'JavaScript', description: 'Interactive multiplayer game with React and JavaScript.', tech: ['React', 'JavaScript'] },
  { title: 'Weather App', category: 'React', description: 'Responsive application displaying temperature, humidity and weather conditions.', tech: ['React', 'API'] },
  { title: 'Loan Prediction App', category: 'AI', description: 'Machine learning application for loan approval prediction.', tech: ['ML', 'Streamlit'] },
  { title: 'AI Code Editor', category: 'AI', description: 'AI-based coding assistant for problem-solving and development support.', tech: ['JavaScript', 'AI'] },
]

const skills = {
  Languages: ['Java', 'JavaScript'],
  'Web Development': ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js'],
  Databases: ['MongoDB', 'MySQL'],
  'Tools & Cloud': ['Git', 'GitHub', 'Docker', 'CI/CD', 'Render', 'Streamlit', 'Kubernetes'],
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)
  const [formStatus, setFormStatus] = useState('')
  const [typedIndex, setTypedIndex] = useState(0)

  const roles = ['Software Developer', 'Full Stack Developer', 'AI Enthusiast', 'Java & DSA Programmer']

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const timer = window.setInterval(() => setTypedIndex((value) => (value + 1) % roles.length), 2200)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'contact']
    const observer = new IntersectionObserver((entries) => {
      const visibleSection = entries.find((entry) => entry.isIntersecting)
      if (visibleSection) setActiveSection(visibleSection.target.id)
    }, { rootMargin: '-30% 0px -60% 0px' })

    sectionIds.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const filteredProjects = filter === 'All' ? projects : projects.filter((project) =>
    project.category === filter || project.tech.includes(filter))

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio message from ${form.get('name')}`)
    const body = encodeURIComponent(`${form.get('message')}\n\nFrom: ${form.get('email')}`)
    setFormStatus('Opening Gmail compose...')
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=sanjana081220@gmail.com&su=${subject}&body=${body}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <div className="site-shell">
      <div className="cursor-glow" />
      <div className="grid-bg" />
      <nav className="nav">
        <a className="brand-lockup" href="#home" aria-label="Sanjana Chauhan, home">
          <span className="brand"><span>SC</span></span>
          <span className="brand-name">Sanjana Chauhan<small>DEVELOPER PORTFOLIO</small></span>
        </a>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => {
            const sectionId = item.toLowerCase()
            return (
            <a key={item} href={`#${sectionId}`} aria-current={activeSection === sectionId ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item}</a>
            )
          })}
        </div>
        <div className="nav-actions">
          <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className={`menu-button ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
            <span /><span />
          </button>
        </div>
      </nav>

      <main>
        <section className="hero section" id="home">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="status-pill"><span /> Available for opportunities</div>
            <p className="eyebrow">Hello, I’m</p>
            <h1>Sanjana<br /><span>Chauhan</span></h1>
            <div className="role-line"><span>{roles[typedIndex]}</span></div>
            <p className="hero-description">
              Building intelligent, scalable digital experiences at the intersection of Java, full-stack development and AI.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">Explore projects <ArrowDown size={17} /></a>
              <a className="secondary-button" href="#contact">
                <Download size={17} /> Resume
              </a>
            </div>
            <div className="social-row">
              <a href="tel:+919919261458" aria-label="Phone"><Phone size={18} /></a>
              <a href="mailto:sanjana081220@gmail.com" aria-label="Email"><Mail size={18} /></a>
              <span>Sanjana Chauhan</span>
            </div>
          </motion.div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
            <div className="orbit orbit-one"><span>Java</span></div>
            <div className="orbit orbit-two"><span>AI</span></div>
            <div className="portrait">
              <div className="portrait-ring" />
              <div className="portrait-core"><span>SC</span><small>DEVELOPER</small></div>
            </div>
            <div className="tech-chip chip-one">React</div>
            <div className="tech-chip chip-two">Java</div>
            <div className="tech-chip chip-three">Node.js</div>
          </motion.div>
        </section>

        <section className="stats" aria-label="Key statistics">
          {[['70+', 'LeetCode Problems'], ['1200+', 'Contributions'], ['8.5', 'CGPA'], ['2', 'Internships']].map(([value, label]) =>
            <motion.div key={label} className={label === 'Contributions' ? 'highlight-stat' : ''} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <strong>{value}</strong><span>{label}</span>
            </motion.div>
          )}
        </section>

        <section className="section" id="about">
          <div className="section-heading"><p>01 / About</p><h2>Turning ideas into <span>digital experiences.</span></h2></div>
          <div className="about-grid">
            <div className="about-card glass-card">
              <MousePointer2 className="about-icon" />
              <p>Motivated Software Developer and AI Enthusiast with knowledge of Java, Data Structures & Algorithms, Full-Stack Web Development and Artificial Intelligence concepts.</p>
              <p>Passionate about building real-world applications and solving meaningful technical problems.</p>
            </div>
            <div className="focus-card glass-card">
              <span>Core focus</span>
              <div>Full-stack development</div>
              <div>Data structures & algorithms</div>
              <div>Artificial intelligence</div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading"><p>02 / Expertise</p><h2>My technical <span>toolkit.</span></h2></div>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items], index) =>
              <motion.article className="skill-card glass-card" key={category} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{category}</h3>
                <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.article>
            )}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading row-heading">
            <div><p>03 / Work</p><h2>Selected <span>projects.</span></h2></div>
            <div className="filters">
              {['All', 'AI', 'Full Stack', 'React', 'JavaScript'].map((item) =>
                <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>
              )}
            </div>
          </div>
          <div className="project-grid">
            {filteredProjects.map((project, index) =>
              <motion.article className="project-card" key={project.title} layout initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} onClick={() => setSelectedProject(project)}>
                <div className={`project-preview preview-${index % 4}`}>
                  <span className="preview-code">{project.category === 'AI' ? 'AI' : '</>'}</span>
                  <div className="preview-orb" />
                </div>
                <div className="project-content">
                  <div className="project-meta"><span>0{index + 1}</span><ArrowUpRight size={20} /></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
                  <button className="details-button" onClick={(event) => { event.stopPropagation(); setSelectedProject(project) }}>View details</button>
                </div>
              </motion.article>
            )}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading"><p>04 / Journey</p><h2>Experience & <span>education.</span></h2></div>
          <div className="timeline">
            <article>
              <div className="timeline-dot"><BriefcaseBusiness size={18} /></div>
              <div className="timeline-card glass-card">
                <span>Sep 2025 – Nov 2025</span>
                <h3>Data Science Intern</h3>
                <p>UPTEC Computer Consultancy Ltd.</p>
                <small>Data Science concepts and practical techniques.</small>
              </div>
            </article>
            <article>
              <div className="timeline-dot"><BriefcaseBusiness size={18} /></div>
              <div className="timeline-card glass-card">
                <span>Aug 2024 – Nov 2024</span>
                <h3>Frontend Development Trainee</h3>
                <p>Bansal Institute of Engineering & Technology / Digital Navik Pvt. Ltd.</p>
                <small>Training in HTML, CSS, JavaScript and React.js.</small>
              </div>
            </article>
            <article>
              <div className="timeline-dot"><GraduationCap size={18} /></div>
              <div className="timeline-card glass-card">
                <span>Education</span>
                <h3>B.Tech — Information Technology</h3>
                <p>Bansal Institute of Engineering and Technology, AKTU Lucknow</p>
                <small>CGPA: 8.5</small>
              </div>
            </article>
            <article>
              <div className="timeline-dot"><GraduationCap size={18} /></div>
              <div className="timeline-card glass-card">
                <span>Senior Secondary</span>
                <h3>SPVIC, Musahari, Deoria</h3>
                <p>Percentage: 72%</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="contact-card">
            <div>
              <p>05 / Contact</p>
              <h2>Let’s build something <span>remarkable.</span></h2>
              <div className="contact-details">
                <strong>Sanjana Chauhan</strong>
                <a href="tel:+919919261458"><Phone size={16} /> +91 9919261458</a>
                <a href="mailto:sanjana081220@gmail.com"><Mail size={16} /> sanjana081220@gmail.com</a>
              </div>
            </div>
            <form onSubmit={submitContact}>
              <label>Name<input required name="name" placeholder="Your name" /></label>
              <label>Email<input required type="email" name="email" placeholder="you@email.com" /></label>
              <label>Message<textarea required name="message" placeholder="Tell me about your project..." /></label>
              <button className="primary-button" type="submit">Send message <Send size={16} /></button>
              {formStatus && <p className="form-status">{formStatus}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home"><span>SC</span></a>
        <p>© {new Date().getFullYear()} Sanjana Chauhan</p>
        <a href="mailto:sanjana081220@gmail.com"><Mail size={16} /> Email</a>
      </footer>

      {selectedProject && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={() => setSelectedProject(null)}>
          <motion.div className="project-modal" initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close">×</button>
            <span>{selectedProject.category}</span>
            <h2>{selectedProject.title}</h2>
            <p>{selectedProject.description}</p>
            <div className="project-tech">{selectedProject.tech.map((item) => <b key={item}>{item}</b>)}</div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default App
