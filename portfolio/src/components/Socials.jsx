import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { links } from '../data'
export default function Socials() {
  return (<div className="socials">
    <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub/></a>
    <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin/></a>
  </div>)
}
