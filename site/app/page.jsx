import { about, cme, education, experience, languages, notes, offDuty, paper, person, plate, research, skills, slots } from "./content";
import CmeFigure from "./cme-figure";
import FactShuffle from "./fact-shuffle";
import HeroLive from "./hero-live";
import Motion from "./motion";
import NavWatch from "./nav-watch";
import OrbCursor from "./orb-cursor";
import Sky from "./sky";
import ThemeToggle from "./theme-toggle";
import TravelMap from "./travel-map";

function Fill({ children }) {
  return <span className="fill">{children}</span>;
}

// A button whose label rolls up on hover: the copy below is CSS-only and hidden from screen readers.
function Roll({ children }) {
  return <span className="btn-roll"><span className="btn-roll-in" data-text={children}>{children}</span></span>;
}

const SECTIONS = [["#about", "About"], ["#research", "Research"], ["#experience", "Experience"], ["#off-duty", "Off duty"]];

function Nav() {
  return (
    <div className="nav-bar">
    <nav className="nav container" aria-label="Main">
      <a className="wordmark" href="#top">{person.name}</a>
      <ul className="nav-links">
        {SECTIONS.map(([href, text]) => <li key={href}><a href={href}>{text}</a></li>)}
      </ul>
      <ThemeToggle />
      <a className="btn btn--small" href={`mailto:${person.email}`} data-magnet><Roll>Email</Roll></a>
    </nav>
    <span className="nav-progress" aria-hidden="true" />
    <NavWatch />
    </div>
  );
}

function Hero() {
  return (
    <header className="hero" id="top">
      <Sky />
      <div className="hero-frame">
      <div className="hero-stage">
        <h1 className="hero-name">{person.name}</h1>
        <div className="hero-copy">
          <p className="hero-sentence">{person.sentence}</p>
          <div className="hero-actions">
            <a className="btn" href="#research" data-magnet><Roll>See my research</Roll></a>
            {slots.cv
              ? <a className="link" href={slots.cv} download>Download CV</a>
              : <a className="link" href="#about">About me</a>}
          </div>
        </div>
        <div className="hero-dome-wrap">
          <div className="hero-dome-sink">
            <img className="hero-dome hero-dome--day" src="/observatory/dome.svg" alt={plate.alt} width="1440" height="597" fetchPriority="high" />
            <img className="hero-dome hero-dome--night" src="/observatory/dome-dark.svg" alt={plate.night.alt} width="1440" height="597" loading="lazy" />
            <HeroLive />
          </div>
        </div>
        <p className="hero-plate">
          <span className="by-day">{plate.caption}</span>
          <span className="by-night">{plate.night.caption}</span>
          <span className="plate-live">{plate.live}</span>
        </p>
      </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section className="container about" id="about" aria-labelledby="about-title">
      <h2 id="about-title" data-lines>About me</h2>
      <p className="about-lead" data-words>{about.lead}</p>
      <div className="grid about-body">
        <div className="about-text" data-stagger>
          {about.paras.map((t, i) => <p key={i}>{t}</p>)}
        </div>
        <aside className="about-side">
          {slots.photo && <div className="about-photo" data-slot><img src={slots.photo} alt="Nabeeha Mahanta" width="800" height="1000" loading="lazy" /></div>}
          <dl className="facts" data-stagger>
            {about.facts.map(([k, v]) => (
              <div key={k} className="fact-row"><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Research() {
  const m = research.msc;
  return (
    <section className="container research" id="research" aria-labelledby="research-title">
      <h2 id="research-title" data-lines>Research</h2>
      <article className="study" aria-labelledby="msc-title">
        <hr className="rule--double" data-rule />
        <div className="grid study-head">
          <p className="label study-label" data-reveal>{m.label}</p>
          <p className="study-status" data-reveal>{m.status}</p>
        </div>
        <h3 id="msc-title" className="study-title" data-lines>{m.title}</h3>
        <p className="study-question" data-words>{m.question}</p>
        <div className="grid study-body" data-reveal>
          <div className="study-text">{m.paras.map((t, i) => <p key={i}>{t}</p>)}</div>
          <ul className="tags" aria-label="Methods and tools">{m.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </article>
    </section>
  );
}

function Paper() {
  const charts = paper.charts.filter((c) => slots.charts[c.key]);
  return (
    <section className="paper container" id="paper" aria-labelledby="paper-title">
      <p className="label" data-reveal>{paper.label}</p>
      <h2 id="paper-title" className="paper-title" data-lines>{paper.title}</h2>
      <p className="byline" data-reveal>{paper.byline}</p>
      <hr className="rule--double" data-rule />
      <div className="grid abstract" data-reveal>
        <h3 className="label">Abstract</h3>
        <p>{paper.abstract}</p>
      </div>
      <div className="grid keywords" data-reveal>
        <h3 className="label">Keywords</h3>
        <p>{paper.keywords}</p>
      </div>
      <figure className="grid specimen">
        <figcaption className="label specimen-label">Figure 1</figcaption>
        <div className="specimen-number">
          <span className="specimen-digits num" aria-hidden="true" data-count={paper.figure.number}>{paper.figure.number}</span>
          <span className="guide guide--cap" data-guide><span>figure height</span></span>
          <span className="guide guide--base" data-guide><span>baseline</span></span>
        </div>
        <p className="specimen-caption" data-reveal><span className="visually-hidden">{paper.figure.number} </span>{paper.figure.caption}</p>
      </figure>
      <div className="grid results">
        <h3 className="label results-label">Results</h3>
        <div className="results-body" data-reveal>
          <p>{paper.plain}</p>
          <table className="corr">
            <caption className="label corr-caption">Pearson correlation coefficients</caption>
            <thead><tr><th scope="col">r</th><th scope="col">Between</th></tr></thead>
            <tbody>
              {paper.correlations.map((c) => (
                <tr key={c.r}><td className="num corr-r">{c.r}</td><td>{c.what}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="results-line">{paper.result}</p>
          <p className="results-tools">
            <span className="label">Tools</span> {paper.tools.join(", ")}
          </p>
          {slots.poster && <p><a className="link" href={slots.poster}>View the full poster, PDF</a></p>}
        </div>
      </div>
      {charts.length > 0 && (
        <div className="charts">
          {charts.map((c) => (
            <figure key={c.key} className={`chart${c.wide ? " chart--wide" : ""}`}>
              <img src={slots.charts[c.key]} alt={c.alt} loading="lazy" />
              <figcaption className="chart-caption">{c.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

function Finding() {
  return (
    <section className="band" aria-label="Finding">
      <span className="band-bg" aria-hidden="true" />
      <div className="container band-inner">
        <p className="band-statement" data-words>{paper.finding}</p>
        <figure className="cme">
          <CmeFigure label={`${cme.label}. ${cme.caption}`} />
          <figcaption className="cme-caption">
            <span className="label">{cme.label}</span>
            <ul className="cme-keys">
              {cme.keys.map((k) => (
                <li key={k.cl} className={`cme-key cme-key--${k.cl}`}>{k.text}</li>
              ))}
            </ul>
            <p>{cme.caption}</p>
          </figcaption>
        </figure>
        <div className="band-note" data-reveal>
          <h2 className="label">{paper.findingNote}</h2>
          <p>{paper.findingDetail}</p>
        </div>
      </div>
    </section>
  );
}

function Languages() {
  return (
    <section className="container languages" id="languages" aria-labelledby="languages-title">
      <h2 id="languages-title" data-lines>Languages</h2>
      <ol className="waterfall">
        {languages.map((l) => (
          <li key={l.word} className="waterfall-row" data-lang-row>
            <p className="waterfall-meta">
              <span className="num mono">{l.size} px</span>
              <span>{l.level}</span>
            </p>
            <div className="waterfall-stage" style={{ "--size": l.size }} data-skew>
              <p className={`waterfall-word face-${l.face}`} lang={l.lang}>
                {l.word}{l.english !== l.word && <span className="visually-hidden"> ({l.english})</span>}
              </p>
              {/* on hover the native word gives way to its English name, running as a loop */}
              <div className="waterfall-marquee" aria-hidden="true">
                <div className="marquee-track">
                  {Array.from({ length: 12 }, (_, i) => (
                    <span key={i} className="marquee-item">
                      {l.english}
                      <svg className="marquee-star" viewBox="-10 -10 20 20"><path d="M0 -10 C1 -2 2 -1 10 0 C2 1 1 2 0 10 C-1 2 -2 1 -10 0 C-2 -1 -1 -2 0 -10Z" /></svg>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Experience() {
  return (
    <section className="container record" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title" data-lines>Experience</h2>
      <hr className="rule--double" data-rule />
      <ol className="record-list" data-stagger>
        {experience.map((x) => (
          <li key={x.role + x.org} className="grid record-row">
            <p className="num mono record-when">{x.when}</p>
            <div className="record-main">
              <h3 className="record-what">{x.role}</h3>
              <p className="record-org">{x.org}</p>
              <ul className="record-points">{x.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="record-sub" data-reveal>Education</h3>
      <ol className="record-list" data-stagger>
        {education.map((e) => (
          <li key={e.what} className="grid record-row">
            <p className="num mono record-when">{e.when}</p>
            <div className="record-main">
              <h4 className="record-what">{e.what}</h4>
              <p className="record-org">{e.where}</p>
            </div>
            <p className="record-where">{e.note}</p>
          </li>
        ))}
      </ol>
      <h3 className="record-sub" data-reveal>Skills</h3>
      <div className="grid skills" data-stagger>
        {skills.map((g) => (
          <div key={g.group} className="skill-group">
            <h4 className="label">{g.group}</h4>
            <ul>{g.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="record-cv" data-reveal>
        {slots.cv ? <a className="link" href={slots.cv} download>Download the full CV, PDF</a> : <Fill>CV PDF to add</Fill>}
      </p>
    </section>
  );
}

function Notes() {
  return (
    <section className="container notes" id="notes" aria-labelledby="notes-title">
      <h2 id="notes-title" data-lines>Field notes</h2>
      <p className="lead notes-lede" data-reveal>{notes.lede}</p>
      <ol className="grid note-list" data-stagger>
        {notes.items.map((n) => (
          <li key={n.n} className="note">
            <p className="mono note-n">Note {n.n}</p>
            <h3 className="note-title">{n.title}</h3>
            <p className="note-text">{n.text}</p>
            <p className="note-status">{notes.status}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function OffDuty() {
  return (
    <section className="container offduty" id="off-duty" aria-labelledby="offduty-title">
      <h2 id="offduty-title" data-lines>Off duty</h2>
      <p className="lead offduty-lede" data-reveal>{offDuty.lede}</p>
      <TravelMap places={offDuty.places} links={offDuty.links} />
      <ul className="grid pastimes" data-stagger>
        {offDuty.pastimes.map((p) => (
          <li key={p.title} className="pastime">
            <h3 className="pastime-title">{p.title}</h3>
            <p>{p.text}{p.film && <> <cite>{p.film}</cite>{p.after}</>}</p>
          </li>
        ))}
      </ul>
      <FactShuffle facts={offDuty.facts} />
      <p className="offduty-more" data-reveal><a className="link" href={person.instagram} rel="noopener">More adventures on Instagram</a></p>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" id="contact">
      <div className="container footer-inner">
        <div className="footer-head">
          <div>
            <h2 className="footer-title">Write to me</h2>
            <p className="footer-note">{person.open}</p>
          </div>
          <a className="btn" href={`mailto:${person.email}`} data-magnet><Roll>Send an email</Roll></a>
        </div>
        <div className="footer-cols" data-stagger>
          <div className="footer-col">
            <h3 className="footer-label">Write</h3>
            <ul className="footer-list">
              <li><a className="link" href={`mailto:${person.email}`}>{person.email}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3 className="footer-label">Elsewhere</h3>
            <ul className="footer-list">
              <li><a className="link" href={person.linkedin} rel="noopener">LinkedIn</a></li>
              <li><a className="link" href={person.github} rel="noopener">GitHub</a></li>
              <li><a className="link" href={person.instagram} rel="noopener">Instagram</a></li>
              {slots.cv && <li><a className="link" href={slots.cv} download>Curriculum vitae</a></li>}
            </ul>
          </div>
          <div className="footer-col">
            <h3 className="footer-label">On this page</h3>
            <ul className="footer-list">
              {SECTIONS.map(([href, text]) => <li key={href}><a className="link" href={href}>{text}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h3 className="footer-label">Based in</h3>
            <p>{person.place}</p>
          </div>
        </div>
        <p className="footer-mark" aria-hidden="true">{person.name}</p>
        <div className="footer-base">
          <p>&copy; {year} {person.name}</p>
          <p>Set in Besley, Hanken Grotesk and Azeret Mono.</p>
          <a className="link" href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Research />
        <Paper />
        <Finding />
        <Experience />
        <Languages />
        <Notes />
        <OffDuty />
      </main>
      <Footer />
      <Motion />
      <OrbCursor />
    </>
  );
}
