import { ArrowUpRight, Atom, BrainCircuit, Braces, CloudCog, Database, FlaskConical, GitBranch, Globe2, Layers3, Server } from 'lucide-react'
import { profile, skills } from '../data/profile'

const skillIcons = {
  code: Braces,
  server: Server,
  brain: BrainCircuit,
  web: Globe2,
  infra: CloudCog,
  test: FlaskConical,
  fundamentals: Layers3,
} as const

const featuredTechnology = [
  { name: 'Python', code: 'PY', icon: BrainCircuit },
  { name: 'React', code: 'RE', icon: Atom },
  { name: 'FastAPI', code: 'API', icon: Server },
  { name: 'PostgreSQL', code: 'DB', icon: Database },
  { name: 'AWS', code: 'AWS', icon: CloudCog },
  { name: 'Git', code: 'GIT', icon: GitBranch },
]

export default function About() {
  return <>
    <section className="section about-section" id="about">
      <div className="about-heading" data-reveal>
        <div className="section-label"><span />PROFILE / EDUCATION</div>
        <h2><span className="heading-line"><span data-text-reveal>Background</span></span><span className="heading-line"><em data-text-reveal>&amp; study.</em></span></h2>
      </div>
      <div className="about-copy" data-reveal>
        <p className="large-copy">I study computer science with an AI and machine learning specialization at {profile.university}.</p>
        <p>My project work covers model access monitoring, event processing, backend APIs and web interfaces. The project notes below reflect the public repositories linked on this site.</p>
        <div className="education-card">
          <div className="education-symbol"><Database size={20} strokeWidth={1.5} /></div>
          <div className="education-copy"><span className="micro-label">CURRENT PROGRAM</span><h3>{profile.education}</h3><p>{profile.university} <span>·</span> Expected {profile.graduation}</p></div>
          <div className="education-grade"><span className="micro-label">CGPA</span><strong>{profile.cgpa}</strong></div>
        </div>
        <a className="text-link codolio-link" href={profile.codolio} target="_blank" rel="noreferrer">Coding profile on Codolio <ArrowUpRight size={16} /></a>
      </div>
    </section>
    <section className="section skills-section" id="skills">
      <div className="skills-heading" data-reveal><div className="section-label"><span />TOOLS / TECHNOLOGIES</div><h2><span className="heading-line"><span data-text-reveal>Technical</span></span> <em data-text-reveal>skills.</em></h2><p>Tools listed from the existing project and profile information.</p>
        <div className="technology-constellation" aria-label="Selected technologies: Python, React, FastAPI, PostgreSQL, AWS and Git">
          <svg className="technology-links" viewBox="0 0 420 300" aria-hidden="true"><path d="M62 65 C180 22 242 65 350 48 S390 170 318 214 S144 250 55 210 S25 98 62 65Z" /><path d="M62 65 C130 120 235 159 350 48M55 210 C141 167 211 134 318 214" /></svg>
          <div className="technology-constellation-head"><span>STACK / 06</span><i>PROJECT TOOLKIT</i></div>
          {featuredTechnology.map(({ name, code, icon: Icon }, index) => <div className={`technology-node technology-node-${index + 1}`} key={name}><span className="technology-node-icon"><Icon size={19} strokeWidth={1.5} /></span><span className="technology-node-code">{code}</span><strong>{name}</strong></div>)}
          <div className="technology-constellation-foot"><span>BACKEND</span><span>AI / DATA</span><span>INFRA</span></div>
        </div>
      </div>
      <div className="skill-categories">
        {skills.map((category, index) => {
          const Icon = skillIcons[category.icon as keyof typeof skillIcons]
          return <article className="skill-category" key={category.name} data-reveal>
            <div className="skill-category-head"><div className="skill-icon"><Icon size={20} strokeWidth={1.5} /></div><div><span className="micro-label">CATEGORY / {String(index + 1).padStart(2, '0')}</span><h3>{category.name}</h3></div></div>
            <div className="skill-items">{category.items.map((item) => <span className="skill-chip" key={item}><span aria-hidden="true">{item.slice(0, 2).toUpperCase()}</span>{item}</span>)}</div>
          </article>
        })}
      </div>
    </section>
  </>
}
