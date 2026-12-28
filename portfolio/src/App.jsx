import { FaGithub } from 'react-icons/fa6'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Section from './components/Section'
import Contact from './components/Contact'
import { links, experience, projects, certificates } from './data'
export default function App() {
  return (<>
    <Navbar/><Hero/>
    <main>
      <Section id="about" title="About">
        <p className="lead">I am a computer science student with practical experience in Python automation, SOLIDWORKS API (COM automation), AWS scripting, API integration and engineering workflow automation. I am interested in cloud engineering, DevOps and infrastructure automation.</p>
      </Section>
      <Skills/>
      <Section id="experience" title="Experience">
        <ol className="timeline"><li>
          <h3>Automation Intern, WEG</h3><time>September 2026 to December 2026</time>
          <ul>{experience.map(e => <li key={e}>{e}</li>)}</ul>
        </li></ol>
      </Section>
      <Section id="projects" title="Projects">
        <div className="cards">{projects.map(p => (<article key={p.name} className={p.status === 'Planned' ? 'card planned' : 'card'}>
          <small>{p.status}</small><h3>{p.name}</h3><p>{p.text}</p>
          <ul className="chips">{p.tags.map(t => <li key={t}>{t}</li>)}</ul>
          {/* Replace with the repository URL once each repo is public */}
          <a href={links.github} target="_blank" rel="noreferrer"><FaGithub/> Visit my GitHub</a>
        </article>))}</div>
      </Section>
      <Section id="education" title="Education and certifications">
        <div className="two">
          <div className="card"><h3>B.Tech, Computer Science &amp; Engineering</h3><p>CMR University, Bengaluru<br/>2023–2027, final year<br/>CGPA: 8.2</p></div>
          <div>{certificates.map(([n, o]) => <div className="cert" key={n}><h3>{n}</h3><p>{o}</p></div>)}</div>
        </div>
      </Section>
      <Contact/>
    </main>
    <footer className="wrap">© {new Date().getFullYear()} Sagar R, Bengaluru</footer>
  </>)
}
