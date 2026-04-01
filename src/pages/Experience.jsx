import { experiences, education } from '../data'
export default function Experience() {
  return (
    <section className="px-8 py-24 max-w-4xl mx-auto">
      <p className="font-mono text-xs text-violet-400 tracking-widest uppercase mb-3 flex items-center gap-3">Parcours <span className="flex-1 h-px bg-gray-800"></span></p>
      <h2 className="text-4xl font-normal mb-12">Experience professionnelle</h2>
      <div className="relative">
        <div className="absolute left-32 top-0 bottom-0 w-px bg-gray-800"></div>
        {experiences.map((exp, i) => (
          <div key={i} className="grid gap-x-6 py-8 border-b border-gray-800" style={{gridTemplateColumns:'120px 20px 1fr'}}>
            <p className="font-mono text-xs text-gray-500 text-right pt-1 leading-relaxed">{exp.date}</p>
            <div className="w-2 h-2 rounded-full bg-violet-500 mt-1 justify-self-center z-10"></div>
            <div>
              <h3 className="text-base font-medium text-white mb-1">{exp.role}</h3>
              <p className="font-mono text-xs text-violet-400 mb-3">{exp.company}</p>
              <ul className="space-y-1 list-none p-0">
                {exp.tasks.map((t, j) => (
                  <li key={j} className="text-sm text-gray-400"><span className="text-gray-600 mr-2">—</span>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <p className="font-mono text-xs text-violet-400 tracking-widest uppercase mb-3 flex items-center gap-3 mt-16">Formation <span className="flex-1 h-px bg-gray-800"></span></p>
      <h2 className="text-4xl font-normal mb-8">Etudes</h2>
      <div className="space-y-4">
        {education.map((e, i) => (
          <div key={i} className="flex gap-8 p-5 bg-gray-900 border border-gray-800 rounded-lg hover:border-gray-600 transition-colors">
            <span className="font-mono text-xs text-gray-500 min-w-24 pt-1">{e.date}</span>
            <div>
              <p className="text-sm font-medium text-white mb-1">{e.degree}</p>
              <p className="text-sm text-gray-400">{e.school}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}