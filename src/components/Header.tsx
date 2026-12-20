import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Projects', '#work'], ['Experience', '#experience'], ['Achievements', '#achievements'], ['Skills', '#skills'], ['Credentials', '#certifications']] as const
  const close = () => setOpen(false)
  return <header className="header">
    <div className="nav-inner">
      <a className="wordmark" href="#home" aria-label="Manav Pofale, home" onClick={close}><span className="brand-icon">M<span>.</span></span><span className="brand-name">MANAV<br />POFALE</span></a>
      <nav id="primary-navigation" aria-label="Main navigation" className={open ? 'nav-links is-open' : 'nav-links'}>
        {links.map(([title, url]) => <a key={url} href={url} onClick={close}>{title}</a>)}
        <a href="#contact" className="mobile-contact" onClick={close}>Contact <ArrowUpRight size={14} /></a>
      </nav>
      <a className="nav-contact" href="#contact">Contact <ArrowUpRight size={15} /></a>
      <button type="button" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
  </header>
}
