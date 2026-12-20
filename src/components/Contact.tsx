import { useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { profile } from '../data/profile'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const subject = String(form.get('subject') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()
    const body = `From: ${name} (${email})\n\n${message}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return <footer className="section contact-section" id="contact">
    <div className="contact-layout">
      <div className="contact-main" data-reveal>
        <div className="section-label"><span />CONTACT / 04</div>
        <h2><span className="heading-line"><span data-text-reveal>Let’s discuss</span></span><span className="heading-line"><em data-text-reveal>software &amp; AI.</em></span></h2>
        <p>For software engineering internships, AI/ML roles and project inquiries.</p>
        <div className="contact-direct">
          <a href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}<ArrowUpRight size={15} /></a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={16} />{profile.phone}<ArrowUpRight size={15} /></a>
        </div>
        <div className="contact-profile-card">
          <img src={`${import.meta.env.BASE_URL}assets/manav-profile-photo.jpg`} alt="Manav Pofale" />
          <div className="contact-profile-copy"><strong>{profile.name}</strong><span>{profile.role}</span><div className="contact-profile-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href={profile.codolio} target="_blank" rel="noreferrer" aria-label="Codolio"><span>C</span></a>
          </div></div>
        </div>
      </div>
      <form className="contact-form" onSubmit={openEmailDraft} data-reveal>
        <label><span>Your name</span><input name="name" autoComplete="name" required placeholder="Name" /></label>
        <label><span>Email address</span><input name="email" type="email" autoComplete="email" required placeholder="name@example.com" /></label>
        <label><span>Subject</span><input name="subject" required placeholder="What would you like to discuss?" /></label>
        <label className="message-field"><span>Your message</span><textarea name="message" required rows={5} placeholder="A few details about your inquiry" /></label>
        <button className="contact-submit" type="submit">{sent ? 'Open email draft again' : 'Prepare message'} <ArrowRight size={17} /></button>
        <p className="contact-form-note" aria-live="polite">Your email app will open with the message filled in.</p>
      </form>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.fullName}</span><span>{profile.location}</span><a href="#home">Back to top <ArrowUp size={14} /></a></div>
    <a className="back-to-top-float" href="#home" aria-label="Back to top"><ArrowUp size={19} /></a>
  </footer>
}
