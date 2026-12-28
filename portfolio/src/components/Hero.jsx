import { useEffect, useState } from 'react'
import { FaDownload } from 'react-icons/fa6'
import { links, stages } from '../data'
import Socials from './Socials'
export default function Hero() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  // Step through the pipeline until the visitor picks a stage.
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setActive(a => (a + 1) % stages.length), 2600)
    return () => clearInterval(t)
  }, [auto])
  return (<header id="top" className="hero wrap">
    <div className="intro">
      <h1>Sagar R automates the work between code and cloud.</h1>
      <p className="role">Cloud &amp; DevOps Engineer Aspirant | Cloud Automation</p>
      <p>Final-year computer science student in Bengaluru, India.</p>
      <div className="actions">
        <a className="btn" href={links.resume} download><FaDownload/> Download Resume</a>
        <a className="btn ghost" href="#projects">View projects</a>
        <Socials/>
      </div>
    </div>
    <div className="pipeline" aria-label="My path as a pipeline">
      {stages.map(([name], i) => (
        <button key={name} className={i === active ? 'on' : i < active ? 'done' : ''} aria-pressed={i === active}
          onClick={() => { setActive(i); setAuto(false) }}><i/>{name}</button>))}
      <p key={active}>{stages[active][1]}</p>
    </div>
  </header>)
}
