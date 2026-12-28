import { useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
const items = ['about', 'skills', 'experience', 'projects', 'education', 'contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (<nav><div className="wrap bar">
    <a href="#top" className="logo">Sagar R</a>
    <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <FaXmark/> : <FaBars/>}</button>
    <ul className={open ? 'open' : ''}>{items.map(i => <li key={i}><a href={'#' + i} onClick={() => setOpen(false)}>{i[0].toUpperCase() + i.slice(1)}</a></li>)}</ul>
  </div></nav>)
}
