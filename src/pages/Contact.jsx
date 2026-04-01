import { profile } from '../data'
const items = [
  { icon: '✉', label: 'Email',     value: profile.email,                  href: 'mailto:' + profile.email },
  { icon: '📞', label: 'Telephone', value: profile.phone,                  href: 'tel:0769483190' },
  { icon: '💼', label: 'LinkedIn',  value: 'mohammed-kardal',              href: profile.linkedin },
  { icon: '⌨',  label: 'GitHub',   value: 'github.com/medkaad',           href: profile.github },
]
export default function Contact() {
  return (
    <section className="px-8 py-24 max-w-4xl mx-auto">
      <p className="font-mono text-xs text-violet-400 tracking-widest uppercase mb-3 flex items-center gap-3">Contact <span className="flex-1 h-px bg-gray-800"></span></p>
      <h2 className="text-4xl font-normal mb-4">Me contacter</h2>
      <p className="text-gray-400 max-w-md mb-10 leading-relaxed">Disponible immediatement pour un poste en CDI, CDD ou mission freelance.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map(c => (
          <a key={c.label} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
            className="flex items-center gap-4 p-5 bg-gray-900 border border-gray-800 rounded-lg hover:border-emerald-400/50 transition-all duration-200 no-underline">
            <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-lg flex-shrink-0">{c.icon}</div>
            <div>
              <p className="font-mono text-xs text-gray-500 uppercase tracking-widest mb-1">{c.label}</p>
              <p className="text-sm font-medium text-white">{c.value}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}