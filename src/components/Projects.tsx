import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Database, GitBranch, GitMerge, ShieldCheck, Activity, Blocks, Plus, Minus, Server, Clock3 } from 'lucide-react'
import { projects, profile } from '../data/profile'

function ProjectArt({ type }: { type: string }) {
  if (type === 'model') return <div className="project-art model-art" role="img" aria-label="ModelVault architecture: telemetry ingestion, timestamp reconciliation, anomaly detection, identity correlation, and risk assessment">
    <div className="art-grid" />
    <div className="architecture-flow model-flow">
      {[
        { icon: Activity, title: 'LOGS', note: 'ingest' },
        { icon: Clock3, title: 'TIME', note: 'reconcile' },
        { icon: Blocks, title: 'ML', note: 'score' },
        { icon: GitBranch, title: 'IDENTITY', note: 'correlate' },
        { icon: ShieldCheck, title: 'RISK', note: 'assess' },
      ].map(({ icon: Icon, title, note }, index) => <div className="architecture-step" key={title}>
        <div className="architecture-node"><Icon size={19} strokeWidth={1.5} /><b>{title}</b></div>
        <span>{note}</span>
        {index < 4 && <ArrowRight className="flow-arrow" size={15} />}
      </div>)}
    </div>
    <span className="art-caption">MODEL ACCESS / SECURITY ANALYSIS</span>
  </div>

  return <div className="project-art reconcile-art" role="img" aria-label="Order reconciliation architecture: mobile, web, and delivery events feed a deterministic reconciliation engine, then produce versioned order state and audit history">
    <div className="art-grid" />
    <div className="reconcile-architecture">
      <div className="source-stack"><div>MOBILE</div><div>WEB</div><div>DELIVERY</div></div>
      <ArrowRight size={18} className="flow-arrow" />
      <div className="reconcile-core"><GitMerge size={23} /><span>RULES<br />ENGINE</span></div>
      <ArrowRight size={18} className="flow-arrow" />
      <div className="reconcile-outputs"><div><Database size={18} /> ORDER STATE</div><div><Server size={18} /> AUDIT LOG</div></div>
    </div>
    <span className="art-caption">EVENTS / RESOLUTION / AUDIT TRAIL</span>
  </div>
}

export default function Projects() {
  const [expanded, setExpanded] = useState<number | null>(null)
  return <section id="work" className="section work-section">
    <div className="section-top" data-reveal>
      <div><div className="section-label"><span />SELECTED WORK / 02</div><h2><span className="heading-line"><span data-text-reveal>Projects</span></span><span className="heading-line"><em data-text-reveal>&amp; systems.</em></span></h2></div>
      <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={16} /></a>
    </div>
    <div className="project-grid">
      {projects.map((project, index) => <article className="project-card" key={project.title}>
        <ProjectArt type={project.type} />
        <div className="project-content">
          <div className="project-card-top"><span className="project-category">{project.kind}</span><span className="project-index">{project.index} / 02</span></div>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <div className="project-facts" aria-label={`${project.title} documented technical details`}>
            {project.facts.map((fact) => <div key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}
          </div>
          <div className="stack project-stack">{project.stack.map(technology => <span key={technology}>{technology}</span>)}</div>
          <div className="project-actions">
            <a href={project.url} target="_blank" rel="noreferrer" className="text-link">Source code <ArrowUpRight size={15} /></a>
            <button type="button" className="text-link" aria-expanded={expanded === index} aria-controls={`project-detail-${index}`} onClick={() => setExpanded(expanded === index ? null : index)}>
              {expanded === index ? 'Less detail' : 'Read detail'} {expanded === index ? <Minus size={15} /> : <Plus size={15} />}
            </button>
          </div>
          <div id={`project-detail-${index}`} hidden={expanded !== index} className="project-detail"><p>{project.detail}</p></div>
        </div>
      </article>)}
    </div>
  </section>
}
