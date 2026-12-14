import { useEffect, useRef, useState } from 'react';
import content from './data/content.js';

const { profile, projects } = content;
const tel = `tel:${profile.phone.replace(/\s/g, '')}`;

const Arrow = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);
const Back = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export default function App() {
  const [open, setOpen] = useState(null);
  const [photo, setPhoto] = useState(false);
  const lastRow = useRef(null);
  const backBtn = useRef(null);
  const project = projects.find(p => p.slug === open);
  const [first, ...rest] = profile.displayName.split(' ');

  const close = () => { setOpen(null); lastRow.current?.focus(); };

  useEffect(() => {
    if (!project) return;
    backBtn.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = e => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [project]);

  return (
    <>
      <header className="top">
        <span className="mark">{profile.name.replace(' Mayur', '')}</span>
      </header>

      <main>
        <section className="hero">
          <div className="frame">
            <span className="flabel">{profile.role[0]}</span>
            <h1>
              <span>{first}</span>
              <span>{rest.join(' ')}</span>
            </h1>
            <span className="fsize">{profile.location}</span>
            {['tl', 'tr', 'bl', 'br'].map(c => <i key={c} className={`h ${c}`} aria-hidden="true" />)}
          </div>
          <div className="intro">
            <p className="tagline">{profile.tagline}</p>
            <img className={`photo${photo ? ' on' : ''}`} src="/photo.jpg" alt="" onLoad={() => setPhoto(true)} onError={e => e.target.remove()} />
          </div>
        </section>

        <section className="work" aria-labelledby="work-h">
          <h2 id="work-h">Projects</h2>
          <ul className="list">
            {projects.map(p => (
              <li key={p.slug}>
                <button className="row" onClick={e => { lastRow.current = e.currentTarget; setOpen(p.slug); }}>
                  <span className="rname">{p.name}</span>
                  <span className="rtag">{p.tag}</span>
                  <span className="rgo"><Arrow /></span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="contact">
          <a href={tel}>{profile.phone}</a>
        </span>
      </footer>

      {project && (
        <section className="panel" role="dialog" aria-modal="true" aria-label={project.name}>
          <div className="sheet">
            <div className="pbar">
              <button ref={backBtn} className="back" onClick={close}><Back /> All projects</button>
            </div>
            <h2 className="ptitle">{project.name}</h2>
            <p className="sub">{project.category}</p>
            {project.links?.length > 0 && (
              <div className="links">
                {project.links.map(l => (
                  <a key={l.href} className="btn solid" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                ))}
              </div>
            )}
            <div className="cols">
              <div><h3>Overview</h3>{project.overview.map((t, i) => <p key={i}>{t}</p>)}</div>
              <div><h3>My role</h3><ul>{project.responsibilities.map(r => <li key={r}>{r}</li>)}</ul></div>
            </div>
            {project.videos?.length > 0 && (
              <div className="videos">
                {project.videos.map(v => (
                  <figure key={v.src}>
                    <video src={v.src} controls muted playsInline preload="metadata" />
                    <figcaption>{v.title}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
