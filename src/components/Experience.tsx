import { ArrowUpRight, BriefcaseBusiness, FileText } from 'lucide-react'
import { experience } from '../data/profile'

export default function Experience() {
  return <section className="section experience-section" id="experience">
    <div className="experience-heading" data-reveal><div className="section-label"><span />WORK / EXPERIENCE</div><h2><span className="heading-line"><span data-text-reveal>Experience</span></span><span className="heading-line"><em data-text-reveal>&amp; practice.</em></span></h2></div>
    <div className="experience-list">
      {experience.map((item, index) => <article className="experience-item" key={`${item.organization}-${item.role}`} data-reveal>
        <div className="experience-marker"><span>{String(index + 1).padStart(2, '0')}</span><i /></div>
        <div className="experience-body">
          <div className="experience-top"><div><span className="micro-label">{item.period}</span><h3>{item.role}</h3><p className="experience-company"><BriefcaseBusiness size={14} />{item.organization}<span>·</span>{item.context}</p></div><ArrowUpRight className="experience-arrow" size={17} /></div>
          <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
          {item.documents.length > 0 && <div className="experience-documents" aria-label={`${item.organization} supporting documents`}>
            {item.documents.map(document => <a key={document.label} href={`${import.meta.env.BASE_URL}${document.file}`} target="_blank" rel="noreferrer"><FileText size={14} />{document.label}<ArrowUpRight size={13} /></a>)}
          </div>}
        </div>
      </article>)}
    </div>
  </section>
}
