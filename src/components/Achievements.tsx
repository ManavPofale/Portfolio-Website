import { ArrowUpRight, Award, BadgeCheck, BrainCircuit, Braces, CloudCog, Code2, GitCommitHorizontal, GraduationCap, Network } from 'lucide-react'
import { achievements, certifications, codingProfiles, competitionCertificates, hackathons, profile } from '../data/profile'

const credentialSymbols = [
  { name: 'McKinsey.org Forward', label: 'Certificate', icon: Award, href: 'assets/credentials/mckinsey-forward-program-certificate.png' },
  { name: 'AWS Cloud Foundations', label: 'AWS Academy', icon: CloudCog, href: 'assets/credentials/aws-academy-cloud-foundations.pdf' },
  { name: 'Machine learning concepts', label: 'Microsoft Learn', icon: BrainCircuit, href: 'https://learn.microsoft.com/en-in/users/manavpofale-6870/achievements?source=docs' },
  { name: 'Computer Networks', label: 'NPTEL ? SWAYAM', icon: Network, href: 'assets/credentials/nptel-computer-networks-internet-protocol.jpg' },
  { name: 'JavaScript Intermediate', label: 'HackerRank', icon: Braces, href: 'assets/credentials/hackerrank-javascript-intermediate.pdf' },
  { name: 'Problem Solving Basic', label: 'HackerRank', icon: Code2, href: 'assets/credentials/hackerrank-problem-solving-basic.pdf' },
  { name: 'Software Engineer Intern', label: 'HackerRank', icon: BadgeCheck, href: 'assets/credentials/hackerrank-software-engineer-intern.pdf' },
]

export default function Achievements() {
  return <>
    <section className="section achievements-section" id="achievements">
      <div className="section-top" data-reveal>
        <div><div className="section-label"><span />ACHIEVEMENTS / ACTIVITY</div><h2><span className="heading-line"><span data-text-reveal>Results</span></span><span className="heading-line"><em data-text-reveal>&amp; milestones.</em></span></h2></div>
        <a className="text-link" href={profile.codolio} target="_blank" rel="noreferrer">Coding profile <ArrowUpRight size={15} /></a>
      </div>
      <div className="achievement-grid">
        {achievements.map((item, index) => <article className="achievement-card" key={item.title} data-reveal>
          <div className="achievement-top"><span className="achievement-number">{String(index + 1).padStart(2, '0')}</span>{index === 0 ? <Award size={18} /> : index === 2 ? <GitCommitHorizontal size={18} /> : <Code2 size={18} />}</div>
          <strong>{item.value}</strong><h3>{item.title}</h3><p>{item.detail}</p>
        </article>)}
      </div>
      <div className="coding-record" data-reveal>
        <div className="subsection-heading"><div className="achievement-icon"><Code2 size={18} /></div><div><span className="micro-label">CODING PROFILES · CHECKED 20 DEC 2026</span><h3>Current platform stats</h3></div></div>
        <div className="coding-stats" data-stagger>{codingProfiles.map(profileItem => <a className="coding-stat" key={profileItem.platform} href={profileItem.url} target="_blank" rel="noreferrer"><span>{profileItem.platform} <ArrowUpRight size={12} /></span><strong>{profileItem.metric}</strong><small>{profileItem.detail}</small></a>)}</div>
      </div>
      <div className="hackathon-row" data-reveal>
        <div className="subsection-heading"><div className="achievement-icon"><GraduationCap size={18} /></div><div><span className="micro-label">HACKATHONS</span><h3>Participation</h3></div></div>
        <ul data-stagger>{hackathons.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>
    <section className="section certifications-section" id="certifications">
      <div className="certification-heading" data-reveal>
        <div className="section-label"><span />CERTIFICATIONS / PROGRAMS</div>
        <h2><span className="heading-line"><span data-text-reveal>Credentials</span></span><span className="heading-line"><em data-text-reveal>&amp; learning.</em></span></h2>
        <p>Learning records across cloud, networking, software development and professional skills.</p>
        <div className="credential-symbol-board">
          <div className="credential-symbol-board-head"><span>CREDENTIAL MARKS / 07</span><span>BADGES + CERTIFICATES</span></div>
          <div className="credential-symbol-grid">{credentialSymbols.map(({ name, label, icon: Icon, href }) => <a className="earned-symbol" key={name} href={href.startsWith('http') ? href : `${import.meta.env.BASE_URL}${href}`} target="_blank" rel="noreferrer"><span className="earned-symbol-icon"><Icon size={21} strokeWidth={1.5} /></span><span className="earned-symbol-copy"><small>{label}</small><strong>{name}</strong></span><ArrowUpRight className="earned-symbol-arrow" size={13} /></a>)}</div>
          <div className="credential-symbol-board-foot"><span>SELECT A MARK TO OPEN ITS RECORD</span><i>MP / 07</i></div>
        </div>
      </div>
      <div className="certification-list">
        {certifications.map((credential, index) => <article className="certification-card" key={credential.name} data-reveal><div className="certification-symbol"><BadgeCheck size={19} strokeWidth={1.5} /></div><div><span className="micro-label">CERTIFICATE / {String(index + 1).padStart(2, '0')}</span><h3>{credential.name}</h3><p>{credential.detail}</p></div><div className="credential-actions"><a className="certification-link" href={credential.file.startsWith('http') ? credential.file : `${import.meta.env.BASE_URL}${credential.file}`} target="_blank" rel="noreferrer">{credential.linkLabel ?? 'View file'} <ArrowUpRight size={14} /></a>{credential.verifyUrl && <a className="certification-link" href={credential.verifyUrl} target="_blank" rel="noreferrer">Verify badge <ArrowUpRight size={14} /></a>}</div></article>)}
      </div>
      <div className="competition-certificates-block" data-reveal>
        <div className="subsection-heading"><div className="achievement-icon"><Award size={18} /></div><div><span className="micro-label">HACKATHON / COMPETITION CERTIFICATES</span><h3>Participation records</h3></div></div>
        <div className="certification-list">
          {competitionCertificates.map((credential, index) => <article className="certification-card" key={credential.name}><div className="certification-symbol"><BadgeCheck size={19} strokeWidth={1.5} /></div><div><span className="micro-label">CERTIFICATE / {String(index + 1).padStart(2, '0')}</span><h3>{credential.name}</h3><p>{credential.detail}</p></div>{credential.file && <a className="certification-link" href={`${import.meta.env.BASE_URL}${credential.file}`} target="_blank" rel="noreferrer">View file <ArrowUpRight size={14} /></a>}</article>)}
        </div>
      </div>
    </section>
  </>
}
