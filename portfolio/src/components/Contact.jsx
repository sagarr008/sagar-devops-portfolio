import { links } from '../data'
import Socials from './Socials'
const fields = [['name', 'Name', 'text'], ['phone', 'Phone', 'tel'], ['email', 'Email', 'email']]
export default function Contact() {
  // No backend: submitting opens the visitor's email app with the message filled in.
  const send = e => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.target))
    const body = `${d.message}\n\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}`
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent('Portfolio message from ' + d.name)}&body=${encodeURIComponent(body)}`
  }
  return (<section id="contact" className="contact"><div className="wrap">
    <header><h2>Contact Me</h2><span>(05)</span></header>
    <form onSubmit={send}>
      <h3>Let's build something together 🚀</h3>
      {fields.map(([id, label, type]) => <label key={id} className={id}>{label} *<input name={id} type={type} required/></label>)}
      <label className="message">Your Message *<textarea name="message" rows="4" required/></label>
      <button type="submit">Send Message →</button>
    </form>
    <p>This opens your email app. You can also write to <a href={'mailto:' + links.email}>{links.email}</a></p>
    <Socials/>
  </div></section>)
}
