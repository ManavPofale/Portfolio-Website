import { ArrowDown, ArrowDownRight, ArrowUpRight, Atom, BrainCircuit, Braces, CloudCog, Database, Download, Github, GitBranch, Linkedin, Server } from 'lucide-react'
import { profile } from '../data/profile'

const heroSkills = [
  { name: 'Python', mark: 'PY', icon: Braces, className: 'hero-token-python' },
  { name: 'React', mark: 'RE', icon: Atom, className: 'hero-token-react' },
  { name: 'FastAPI', mark: 'API', icon: Server, className: 'hero-token-api' },
  { name: 'PostgreSQL', mark: 'DB', icon: Database, className: 'hero-token-database' },
  { name: 'AWS', mark: 'AWS', icon: CloudCog, className: 'hero-token-cloud' },
  { name: 'Git', mark: 'GIT', icon: GitBranch, className: 'hero-token-git' },
  { name: 'AI / ML', mark: 'ML', icon: BrainCircuit, className: 'hero-token-ml' },
]

export default function Hero() {
  return <section id="home" className="hero">
    <div className="hero-art" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}assets/continuum.webp")` }} aria-hidden="true" />
    <div className="hero-shell">
      <div className="hero-copy">
        <p className="eyebrow reveal-item"><span className="eyebrow-line" />{profile.role}</p>
        <h1 className="hero-title reveal-item">Manav<br /><span>Pofale<span className="accent-period">.</span></span></h1>
        <p className="hero-intro reveal-item">Computer science student at Parul University, working across backend systems, web applications and machine learning.</p>
        <div className="hero-actions reveal-item">
          <a className="primary-button" href="#work">Selected work <ArrowDownRight size={17} /></a>
          <a className="secondary-button" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>
          <a className="resume-button" href={`${import.meta.env.BASE_URL}assets/Manav-Pofale-Resume.pdf`} download><Download size={15} /> Download résumé</a>
        </div>
      </div>
      <div className="hero-skill-orbit reveal-item" role="img" aria-label="Floating technology marks for Python, React, FastAPI, PostgreSQL, AWS, Git, and AI or machine learning">
        <div className="hero-orbit-panel">
          <div className="hero-orbit-heading"><span>TOOLS / IN PRACTICE</span><span>STACK—07</span></div>
          <svg className="hero-orbit-lines" viewBox="0 0 440 440" aria-hidden="true">
            <circle cx="220" cy="220" r="164" /><circle cx="220" cy="220" r="112" />
            <path d="M220 20V420M20 220H420M79 79L361 361M361 79L79 361" />
            <path d="M220 56C310 74 367 130 384 220S310 368 220 384 73 310 56 220 130 73 220 56Z" />
            <circle className="hero-orbit-point" cx="220" cy="56" r="3" /><circle className="hero-orbit-point point-b" cx="384" cy="220" r="3" /><circle className="hero-orbit-point point-c" cx="220" cy="384" r="3" /><circle className="hero-orbit-point point-d" cx="56" cy="220" r="3" />
          </svg>
          <div className="hero-stack-core"><span>ENGINEERING</span><strong>MP</strong><small>SOFTWARE + AI</small></div>
          {heroSkills.map(({ name, mark, icon: Icon, className }) => <div className={`hero-skill-token ${className}`} key={name}><span className="hero-token-icon"><Icon size={17} strokeWidth={1.6} /></span><span className="hero-token-copy"><small>{mark}</small><strong>{name}</strong></span></div>)}
          <div className="hero-orbit-footer"><span>BACKEND</span><i /><span>DATA</span><i /><span>INTELLIGENCE</span></div>
        </div>
      </div>
      <div className="hero-meta reveal-item">
        <div className="hero-location"><span className="location-dot" />BASED IN <strong>VADODARA, INDIA</strong></div>
        <a className="scroll-link" href="#work">SCROLL TO EXPLORE <ArrowDown size={15} /></a>
        <div className="hero-socials">
          <a href={profile.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noreferrer"><Linkedin size={17} /></a>
          <a href={profile.codolio} aria-label="Codolio coding profile" target="_blank" rel="noreferrer"><span className="codolio-mark">C</span></a>
        </div>
      </div>
    </div>
    <div className="hero-index" aria-hidden="true">PORTFOLIO / 2026</div>
    <div className="fact-strip" aria-label="Portfolio facts">
      <div><strong>720+</strong><span>CODING PROBLEMS</span></div>
      <div><strong>1,100+</strong><span>GITHUB CONTRIBUTIONS</span></div>
      <div><strong>{profile.graduation}</strong><span>EXPECTED GRADUATION</span></div>
      <a href="#achievements">ACHIEVEMENTS <ArrowDownRight size={15} /></a>
    </div>
  </section>
}
