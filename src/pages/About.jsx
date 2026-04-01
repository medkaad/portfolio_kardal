import { skills } from '../data'
export default function About() {
  return (
    <section className="px-8 py-24 max-w-4xl mx-auto">
      <p className="font-mono text-xs text-violet-400 tracking-widest uppercase mb-3 flex items-center gap-3">A propos <span className="flex-1 h-px bg-gray-800"></span></p>
      <h2 className="text-4xl font-normal mb-6">Competences</h2>
      <p className="text-gray-400 max-w-2xl leading-relaxed mb-12">Developpeur web passionne, expertise backend et frontend, experience IBM i et mainframe.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-800 border border-gray-800 rounded-lg overflow-hidden">
        {skills.map(s => (
          <div key={s.category} className="bg-gray-900 hover:bg-gray-800 p-6 transition-colors">
            <h3 className="font-mono text-xs text-emerald-400 uppercase tracking-widest mb-3">{s.category}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map(item => (
                <span key={item} className="bg-gray-800 border border-gray-700 text-gray-400 text-xs px-2 py-1 rounded font-mono">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}