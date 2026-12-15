
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  ShieldCheck,
  Terminal,
  ExternalLink,
  Send,
  CheckCircle2,
} from 'lucide-react'

const skills = [
  {
    title: 'Frontend Development',
    icon: Code2,
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Responsive UI'],
  },
  {
    title: 'Backend Development',
    icon: Terminal,
    items: ['Python', 'FastAPI', 'REST APIs', 'Node.js basics'],
  },
  {
    title: 'Database',
    icon: Database,
    items: ['MySQL', 'SQL', 'Data Modeling'],
  },
  {
    title: 'Tools & Security',
    icon: ShieldCheck,
    items: ['Git & GitHub', 'Linux basics', 'API Testing', 'Web Security'],
  },
]

const certifications = [
  {
    title: 'Cyberhygiene Training',
    issuer: 'APAC Cybersecurity Fund',
    date: 'January 21, 2026',
    image: '/cyberhy.png',
    link: '/cyberhy.png',
  },
  {
    title: 'Educational Tour Cebu-Bohol',
    issuer: 'WORLDTECH INFORMATION SOLUTIONS INC.',
    date: 'November 22, 2025',
    image: '/edu-tour-cert.jpg',
    link: '/edu-tour-cert.jpg',
  },
  {
    title: 'CODECHUM',
    issuer: 'Holy Cross of Davao College',
    date: 'May 14, 2025',
    image: '/codechum.png',
    link: '/codechum.png',
  },
]

const projects = [
  {
    number: '01',
    name: 'FishGrade',
    type: 'AIoT · FULL-STACK · COMPUTER VISION',
    description:
      'An AIoT-enabled tilapia grading system with image detection, weight measurement, and freshness classification.',
    stack: ['React', 'Python', 'FastAPI', 'Computer Vision', 'Raspberry Pi'],
    link: 'https://github.com/GlinCabije16/fishgrade',
    preview: 'fish',
  },
  {
    number: '02',
    name: 'TindahanPOS',
    type: 'FULL-STACK · POINT OF SALE SYSTEM',
    description:
      'A full-stack Point-of-Sale system for managing products, sales transactions, and inventory through a responsive interface.',
    stack: ['Vite', 'React', 'Node.js', 'SQLite'],
    link: 'https://github.com/GlinCabije16/store_management',
    preview: 'tindahan',
  },
  {
  number: '03',
  name: 'mental_health_chatbot',
  type: 'mental_health_chatbot',
  description: 'A C#-based mental health chatbot application.',
  stack: ['C#'],
  link: 'https://github.com/GlinCabije16/MentalHealthChatbot',
  preview: 'mental_health_chatbot',
},
]

function ProjectPreview({ type }) {
  if (type === 'fish') {
    return (
      <div className="project-preview preview-fish">
        <img
          src="/fishgrade.png"
          alt="FishGrade System Preview"
          className="project-image"
        />
      </div>
    )
  }

  if (type === 'tindahan') {
    return (
      <div className="project-preview preview-tindahan">
        <img
          src="/tindahanpos.png"
          alt="TindahanPOS System Preview"
          className="project-image"
        />
      </div>
    )
  }
  if (type === 'mental_health_chatbot') {
  return (
    <div className="project-preview preview-mental_health_chatbot">
      <img
        src="/mental_health_chatbot.png"
        alt="Mental Health Chatbot Preview"
        className="project-image"
      />
    </div>
  )
}

  return (
    <div className={`project-preview preview-${type}`}>
      {/* Existing dashboard or API preview */}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')

  const apiBase =
    import.meta.env.VITE_API_URL || 'http://localhost:8000'

  const closeMenu = () => setMenuOpen(false)

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

 const submit = async (e) => {
  e.preventDefault()
  setSending(true)
  setNotice('')

  try {
    await emailjs.send(
      'service_mwhs0t8',
      'template_hxtvpi4',
      {
        from_name: form.name,
        reply_to: form.email,
        message: form.message,
      },
      {
        publicKey: 'E4rjqgrn6bHdj9XuM',
      }
    )

    setNotice('Message sent successfully!')
    setForm({ name: '', email: '', message: '' })

  } catch (error) {
    console.error('EmailJS Error:', error)
    setNotice('Failed to send message. Please try again.')

  } finally {
    setSending(false)
  }
}
  

  return (
    <div className="app-shell">
      <div className="noise" />

      {/* NAVIGATION */}
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">A<span>.</span></span>
          <span>
            ANGELINE
            <span className="brand-muted"> / PORTFOLIO</span>
          </span>
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {['Home', 'About', 'Skills', 'Certifications', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-new" id="home">
          <div className="hero-content">
            <span className="hero-label">
              FULL-STACK DEVELOPER
            </span>

            <h1>
              Building Digital
              <span> Experiences</span>
              That Matter.
            </h1>

            <p>
              Hi, I'm Angeline Cabije. I'm an aspiring full-stack
              developer passionate about building web applications,
              exploring IoT technologies, and learning more about
              networking and cybersecurity.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="hero-btn">
                View My Work <ArrowUpRight size={16} />
              </a>

              <a href="#about" className="hero-text-link">
                More About Me →
              </a>
            </div>

            <div className="hero-note">
              <span className="hero-status" />
              Open to learning opportunities
            </div>

            <div className="hero-socials">
              <a href="https://github.com/GlinCabije16" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={19} />
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={19} />
              </a>
              <a href="mailto:angeline16cabije@gmail.com" aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-placeholder">
              <img src="/my_pic.png" alt="Angeline Cabije" />
            </div>

            <div className="hero-floating-card">
              <span>MY FOCUS</span>
              <strong>Design · Develop · Create</strong>
            </div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        {/* ABOUT */}
        <section className="about section-wrap" id="about">
          <div className="section-kicker">ABOUT ME</div>

          <div className="section-heading-row">
            <h2>
              Building with <span className="gradient-text">purpose.</span>
            </h2>
            <p className="section-side-note">
              A little about the person behind the code.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-lead">
              <span className="quote-mark">“</span>
              <p>
                Passionate about technology, learning, and creating useful solutions.
              </p>
            </div>

            <div className="about-body">
              <p>
                I'm Angeline Cabije, an aspiring full-stack developer
                interested in web development, IoT, and networking.
              </p>

              <p>
                I also enjoy exploring cybersecurity and continuously
                improving my technical skills through hands-on projects
                and learning.
              </p>

              <div className="about-tags">
                <span>Problem solver</span>
                <span>Continuous learner</span>
                <span>Detail-oriented</span>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERTISE / SKILLS */}
        <section className="skills section-wrap" id="skills">
          <div className="section-kicker">EXPERTISE</div>

          <div className="section-heading-row">
            <h2>
              Tools of the <span className="gradient-text">trade.</span>
            </h2>
            <p className="section-side-note">
              Technologies I'm learning and working with.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }, i) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-top">
                  <span className="skill-icon">
                    <Icon size={21} />
                  </span>
                  <span className="skill-index">0{i + 1}</span>
                </div>

                <h3>{title}</h3>

                <div className="skill-list">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <p className="disclaimer">
            This list reflects my current learning and project experience.
          </p>
        </section>

        {/* CERTIFICATIONS */}
        <section className="certifications section-wrap" id="certifications">
          <div className="section-kicker">CERTIFICATIONS</div>

          <div className="section-heading-row">
            <h2>
              Learning & <span className="gradient-text">Achievements.</span>
            </h2>

            <p className="section-side-note">
              Certificates and learning milestones.
            </p>
          </div>

          <div className="certification-grid">
            {certifications.map((cert, index) => (
              <article className="certification-card" key={cert.title}>
                <div className="certification-image">
                  <img src={cert.image} alt={cert.title} />
                </div>

                <div className="certification-info">
                  <span className="certification-index">
                    {String(index + 1).padStart(2, '0')} / CERTIFICATE
                  </span>

                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                  <span className="certification-date">{cert.date}</span>

                  <a
                    className="project-link"
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Certificate <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects section-wrap" id="projects">
          <div className="section-kicker">RECENT PROJECTS</div>

          <div className="section-heading-row">
            <h2>
              Selected <span className="gradient-text">Projects.</span>
            </h2>
            <p className="section-side-note">
              A selection of projects I've built and explored.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card-new" key={project.number}>
                <ProjectPreview type={project.preview} />

                <div className="project-info">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Project <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="github-callout">
            <div>
              <span className="callout-label">MORE CODE, MORE CURIOSITY</span>
              <h3>Explore my GitHub.</h3>
            </div>

            <a
              className="button button-ghost"
              href="https://github.com/GlinCabije16"
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub <ExternalLink size={15} />
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section-wrap" id="contact">
          <div className="section-kicker">LET'S CONNECT</div>

          <div className="contact-grid">
            <div>
              <h2>
                Have a project
                <br />
                in <span className="gradient-text">mind?</span>
              </h2>

              <p className="contact-copy">
                I'm open to learning opportunities, collaborations,
                internships, and entry-level roles. Send a message
                and let's connect.
              </p>

              <a className="email-link" href="mailto:angeline16cabije@gmail.com">
                <Mail size={17} />
                angeline16cabije@gmail.com
              </a>

              <div className="contact-socials">
                <a href="https://github.com/GlinCabije16" target="_blank" rel="noreferrer">
                  <Github size={19} />
                </a>
                <a href="https://www.linkedin.com/in/lin-cabije-58a057455/" target="_blank" rel="noreferrer">
                  <Linkedin size={19} />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={submit}>
              <label>
                Your name
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Your name"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@email.com"
                  required
                />
              </label>

              <label>
                Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="Tell me a little about what you have in mind..."
                  rows="4"
                  required
                />
              </label>

              <button
                className="button button-primary submit-button"
                disabled={sending}
              >
                {sending ? 'Sending...' : 'Send message'}
                <Send size={16} />
              </button>

              {notice && (
                <p className="form-notice">
                  <CheckCircle2 size={15} />
                  {notice}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">A<span>.</span></span>
          <span>
            ANGELINE
            <span className="brand-muted"> / PORTFOLIO</span>
          </span>
        </a>

        <span>
          Designed & built with curiosity. © {new Date().getFullYear()} Angeline Cabije.
        </span>

        <a href="#home" className="back-top">
          BACK TO TOP
        </a>
      </footer>
    </div>
  )
}

export default App
