import { projects } from '../data'
export default function Projects() {
  return (
    <section className="px-8 py-24 max-w-4xl mx-auto">
      <p className="font-mono text-xs text-violet-400 tracking-widest uppercase mb-3 flex items-center gap-3">Realisations <span className="flex-1 h-px bg-gray-800"></span></p>
      <h2 className="text-4xl font-normal mb-12">Projets personnels</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map(p => (
          <div key={p.name} className="bg-gray-900 border border-gray-800 rounded-lg p-6 flex flex-col gap-3 hover:border-violet-500 transition-all duration-200">
            <div className="text-3xl">{p.emoji}</div>
            <h3 className="text-base font-medium text-white">{p.name}</h3>
            <p className="text-sm text-gray-400 leading-relaxed flex-1">{p.description}</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {p.stack.map(s => (
                <span key={s} className="font-mono text-xs text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-1 rounded">{s}</span>
              ))}
            </div>
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" className="font-mono text-xs text-violet-400 hover:opacity-75 transition-opacity mt-1 no-underline">Voir sur GitHub →</a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}