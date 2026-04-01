import { NavLink } from 'react-router-dom'
import { profile } from '../data'
export default function Home() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-8 max-w-4xl mx-auto pt-20">
      <p className="font-mono text-xs text-violet-400 tracking-widest uppercase mb-6 flex items-center gap-3">
        <span className="block w-8 h-px bg-violet-400"></span>
        Developpeur Full-Stack
      </p>
      <h1 className="text-6xl md:text-8xl font-normal leading-none mb-4 tracking-tight">
        Mohammed<br />
        <span className="italic text-violet-400">Kardal</span>
      </h1>
      <p className="font-mono text-sm text-emerald-400 tracking-wider mb-4">{profile.subtitle}</p>
      <p className="text-gray-400 max-w-xl leading-relaxed mb-8">{profile.description}</p>
      <div className="inline-flex items-center gap-2 bg-emerald-400/10 border border-emerald-400/25 text-emerald-400 text-xs font-mono px-4 py-2 rounded-full mb-8 w-fit">
        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
        Disponible immediatement
      </div>
      <div className="flex gap-4 flex-wrap">
        <NavLink to="/projects" className="bg-violet-500 hover:bg-violet-600 text-white px-6 py-3 rounded text-sm font-medium transition-colors no-underline">Voir mes projets</NavLink>
        <NavLink to="/contact"  className="border border-gray-700 hover:border-violet-400 text-white px-6 py-3 rounded text-sm font-medium transition-colors no-underline">Me contacter</NavLink>
      </div>
    </section>
  )
}