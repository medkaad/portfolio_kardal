import { NavLink } from 'react-router-dom'
export default function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8 px-8">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-gray-600">2026 · Mohammed Kardal · Developpeur Full-Stack · Ile-de-France</p>
        <div className="flex gap-6">
          <NavLink to="/about"      className="font-mono text-xs text-gray-600 hover:text-gray-400 no-underline">A propos</NavLink>
          <NavLink to="/experience" className="font-mono text-xs text-gray-600 hover:text-gray-400 no-underline">Experience</NavLink>
          <NavLink to="/projects"   className="font-mono text-xs text-gray-600 hover:text-gray-400 no-underline">Projets</NavLink>
          <NavLink to="/contact"    className="font-mono text-xs text-gray-600 hover:text-gray-400 no-underline">Contact</NavLink>
        </div>
      </div>
    </footer>
  )
}