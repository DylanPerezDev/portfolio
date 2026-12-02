import { useEffect, useRef, useState } from 'react'
import Console from './Console'
import Cursor from './Cursor'
import NetworkCanvas from './NetworkCanvas'
import { links, projects, stack, t, timeline, type Lang } from './content'

const wrap = 'mx-auto w-full max-w-[1180px] px-5 sm:px-8'

// Rutas que muestra el cursor al pasar por cada enlace del menú.
const routes: Record<Lang, Record<string, string>> = {
  es: { top: '/inicio', about: '/sobre-mi', projects: '/proyectos', experience: '/experiencia', contact: '/contacto' },
  en: { top: '/home', about: '/about', projects: '/projects', experience: '/experience', contact: '/contact' },
}

function readLang(): Lang {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    /* sin almacenamiento: usamos español */
  }
  return 'es'
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang)
  const [copied, setCopied] = useState(false)
  const emailRef = useRef<HTMLSpanElement>(null)
  const c = t[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `Dylan Pérez · ${c.hero.role}`
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignorar */
    }
  }, [lang, c.hero.role])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Si el navegador no deja copiar, seleccionamos el correo para copiarlo a mano.
      const el = emailRef.current
      if (el) {
        const range = document.createRange()
        range.selectNodeContents(el)
        const sel = window.getSelection()
        sel?.removeAllRanges()
        sel?.addRange(range)
      }
    }
  }

  const ext = { target: '_blank', rel: 'noopener noreferrer' }

  return (
    <>
      <Cursor lang={lang} />
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
        <div className={`${wrap} flex h-16 items-center justify-between gap-6`}>
          <a href="#top" data-cursor={`GET ${routes[lang].top}`} className="text-lg font-semibold tracking-tight no-underline">
            Dylan Pérez
          </a>
          <nav aria-label={lang === 'es' ? 'Secciones' : 'Sections'} className="flex items-center gap-1 sm:gap-2">
            {(['about', 'projects', 'experience', 'contact'] as const).map((id) => (
              <a key={id} href={`#${id}`} data-cursor={`GET ${routes[lang][id]}`} className="hidden rounded-lg px-3 py-2 text-[15px] text-muted no-underline hover:text-ink md:inline-block">
                {c.nav[id]}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              data-cursor={lang === 'es' ? 'PUT /idioma?en' : 'PUT /lang?es'}
              lang={lang === 'es' ? 'en' : 'es'}
              className="min-h-11 rounded-lg border border-line px-3 text-[15px] font-medium hover:border-ink"
            >
              {c.langSwitch}
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        <div data-surface="dark" className="relative overflow-hidden bg-brand pb-36 pt-14 text-white sm:pt-20">
          <NetworkCanvas rgb="255,255,255" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(255,255,255,0.16),transparent_55%)]" />
          <div className={`${wrap} relative`}>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-[15px]">
              <span className="h-2 w-2 rounded-full bg-[#5dff9b]" aria-hidden="true" />
              {c.hero.available}
            </p>
            <h1 aria-label="Dylan Pérez" className="mt-6 whitespace-nowrap text-[clamp(44px,13vw,188px)] font-semibold leading-[0.9] tracking-[-0.04em]">
              {'Dylan Pérez'.split('').map((ch, i) =>
                ch === ' ' ? (
                  ' '
                ) : (
                  <span key={i} aria-hidden="true" className="letter" style={{ ['--i' as string]: i }}>
                    {ch}
                  </span>
                ),
              )}
            </h1>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
              <div>
                <p className="text-[clamp(22px,2.6vw,30px)] font-medium leading-tight">{c.hero.role}</p>
                <p className="mt-3 max-w-[44ch] text-lg text-white/85">{c.hero.line}</p>
              </div>
              <div className="flex flex-wrap gap-3">
              <a href="#projects" data-cursor={`GET ${routes[lang].projects}`} className="inline-flex min-h-12 items-center rounded-xl bg-white px-5 font-semibold text-brand no-underline hover:bg-white/90">
                {c.hero.ctaProjects}
              </a>
              <a href="#contact" data-cursor={`GET ${routes[lang].contact}`} className="inline-flex min-h-12 items-center rounded-xl px-5 font-semibold text-white no-underline ring-1 ring-white/60 hover:bg-white/10">
                {c.hero.ctaContact}
              </a>
              </div>
            </div>
          </div>
        </div>

        <div className={`${wrap} relative z-10 -mt-24`}>
          <Console lang={lang} />
        </div>

        <section id="about" className={`${wrap} grid gap-10 py-20 md:grid-cols-[minmax(0,1fr)_340px] md:gap-16 md:py-28`}>
          <div>
            <h2 className="text-[clamp(32px,4vw,48px)] font-semibold leading-[1.05] tracking-tight">{c.about.title}</h2>
            <div className="mt-6 max-w-[62ch] space-y-4 text-muted">
              {c.about.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <dl className="self-end border-t border-line">
            {c.about.facts.map((f) => (
              <div key={f.k} className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-b border-line py-3">
                <dt className="text-muted">{f.k}</dt>
                <dd className="m-0 font-medium">{f.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projects" className={`${wrap} pb-20 md:pb-28`}>
          <h2 className="text-[clamp(32px,4vw,48px)] font-semibold leading-[1.05] tracking-tight">{c.projects.title}</h2>
          <p className="mt-3 text-muted">{c.projects.intro}</p>
          <div className="mt-10 border-t border-line">
            {projects.map((p) => (
              <article key={p.id} className="grid gap-4 border-b border-line py-9 md:grid-cols-[320px_minmax(0,1fr)] md:gap-12">
                <div>
                  <h3 className={`${p.featured ? 'text-[clamp(28px,3vw,36px)]' : 'text-2xl'} font-semibold leading-tight tracking-tight`}>{p.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-[15px] text-muted">
                    <span className={`h-2 w-2 rounded-full ${p.status === 'done' ? 'bg-[#2e9a5b]' : 'bg-brand'}`} aria-hidden="true" />
                    {p.status === 'done' ? c.projects.done : c.projects.building}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stack">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-md border border-line px-2 py-0.5 text-[14px]">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className={`${p.featured ? 'text-xl' : 'text-lg'} leading-snug`}>{p.summary[lang]}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted marker:text-brand">
                    {p.points[lang].map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  {p.note && <p className="mt-4 text-[15px] text-muted">{p.note[lang]}</p>}
                  {(p.repo || p.demo) && (
                    <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                      {p.demo && (
                        <a href={p.demo} {...ext} className="text-brand underline decoration-2 underline-offset-4">
                          {c.projects.demo}
                        </a>
                      )}
                      {p.repo && (
                        <a href={p.repo} {...ext} className="text-brand underline decoration-2 underline-offset-4">
                          {c.projects.repo}
                        </a>
                      )}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <a href={links.github} {...ext} className="mt-8 inline-flex min-h-11 items-center font-semibold text-brand underline decoration-2 underline-offset-4">
            {c.projects.more}
          </a>
        </section>

        <section className={`${wrap} pb-20 md:pb-28`} aria-labelledby="stack-title">
          <h2 id="stack-title" className="text-[clamp(32px,4vw,48px)] font-semibold leading-[1.05] tracking-tight">{c.stack.title}</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((g) => (
              <div key={g.id} className="border-t-2 border-ink pt-4">
                <h3 className="text-[15px] font-medium text-muted">{g.label[lang]}</h3>
                <ul className="mt-3 space-y-1 text-xl font-medium">
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className={`${wrap} pb-20 md:pb-28`}>
          <h2 className="text-[clamp(32px,4vw,48px)] font-semibold leading-[1.05] tracking-tight">{c.experience.title}</h2>
          <ol className="mt-10 border-t border-line">
            {timeline.map((item) => (
              <li key={item.title.es} className="grid gap-2 border-b border-line py-7 md:grid-cols-[200px_minmax(0,1fr)] md:gap-12">
                <p className="font-medium text-brand">{item.when[lang]}</p>
                <div>
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight">{item.title[lang]}</h3>
                  <p className="mt-1 font-medium">{item.place[lang]}</p>
                  <p className="mt-2 max-w-[62ch] text-muted">{item.detail[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer id="contact" data-surface="dark" className="relative overflow-hidden bg-navy text-white">
        <NetworkCanvas rgb="140,200,255" density={0.8} />
        <div className={`${wrap} relative py-20 md:py-28`}>
          <h2 className="text-[clamp(40px,6vw,76px)] font-semibold leading-[0.98] tracking-[-0.03em]">{c.contact.title}</h2>
          <p className="mt-5 max-w-[52ch] text-lg text-white/80">{c.contact.body}</p>
          <p className="mt-10 text-[clamp(22px,3.4vw,40px)] font-medium tracking-tight break-all sm:break-normal">
            <span ref={emailRef}>{links.email}</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyEmail}
              data-cursor={lang === 'es' ? 'POST /copiar' : 'POST /copy'}
              className="inline-flex min-h-12 items-center rounded-xl bg-white px-5 font-semibold text-navy hover:bg-white/90"
            >
              <span aria-live="polite">{copied ? c.contact.copied : c.contact.copy}</span>
            </button>
            <a href={links.linkedin} {...ext} className="inline-flex min-h-12 items-center rounded-xl px-5 font-semibold no-underline ring-1 ring-white/50 hover:bg-white/10">
              LinkedIn
            </a>
            <a href={links.github} {...ext} className="inline-flex min-h-12 items-center rounded-xl px-5 font-semibold no-underline ring-1 ring-white/50 hover:bg-white/10">
              GitHub
            </a>
            {links.cv && (
              <a href={links.cv[lang]} download data-cursor={lang === 'es' ? 'GET /cv.pdf' : 'GET /resume.pdf'} className="inline-flex min-h-12 items-center rounded-xl px-5 font-semibold no-underline ring-1 ring-white/50 hover:bg-white/10">
                {c.contact.cv}
              </a>
            )}
          </div>
          <p className="mt-20 border-t border-white/10 pt-6 text-[15px] text-white/60">
            {c.footer} © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </>
  )
}
