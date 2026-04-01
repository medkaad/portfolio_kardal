import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
const links = [
  { to: '/about',      label: 'A propos' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects',   label: 'Projets' },
  { to: '/contact',    label: 'Contact' },
]
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <nav className={"fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 h-14 bg-gray-950/95 border-b border-gray-800 transition-all duration-300 " + (scrolled ? "backdrop-blur" : "")}>
      <NavLink to="/" className="font-mono text-sm text-violet-400 tracking-widest no-underline">MK.dev</NavLink>
      <ul className="hidden md:flex gap-8 list-none m-0 p-0">
        {links.map(l => (
          <li key={l.to}>
            <NavLink to={l.to} className={({isActive}) => "text-xs tracking-widest uppercase transition-colors no-underline " + (isActive ? "text-violet-400" : "text-gray-400 hover:text-white")}>{l.label}</NavLink>
          </li>
        ))}
      </ul>
      <button className="md:hidden text-gray-400 bg-transparent border-none cursor-pointer text-xl p-2" onClick={() => setOpen(o => !o)}>
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <div className="absolute top-14 left-0 right-0 bg-gray-900 border-b border-gray-800 flex flex-col p-4 gap-4">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} className="text-gray-400 hover:text-white text-sm no-underline" onClick={() => setOpen(false)}>{l.label}</NavLink>
          ))}
        </div>
      )}
    </nav>
  )
}