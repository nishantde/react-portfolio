import { Link } from 'react-router-dom'
import { acquistare } from '../../data/acquistare'
import Reveal from '../../components/Reveal.jsx'
import FadeImage from '../../components/FadeImage.jsx'
import HeroStagger from '../../components/HeroStagger.jsx'
import SectionLabel from '../../components/SectionLabel.jsx'

const sampleClass = {
  title: 'aq-sample-title',
  section: 'aq-sample-section',
  body: 'aq-sample-body',
  eye: 'aq-sample-eye',
}

function PageBlock({ title, body, src, alt }) {
  return (
    <div className="aq-page">
      <div className="aq-split">
        <h3>{title}</h3>
        <p className="aq-copy">{body}</p>
      </div>
      <FadeImage className="cs-figure" src={src} alt={alt} />
    </div>
  )
}

export default function Acquistare() {
  const study = acquistare

  return (
    <article>
      <header className="wrap cs-hero">
        <HeroStagger>
          <SectionLabel>{study.eyebrow}</SectionLabel>
          <h1 className="cs-title">{study.title}</h1>
          <p className="cs-lede">{study.lede}</p>
          <dl className="cs-meta aq-meta">
            {study.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </HeroStagger>
        <FadeImage className="cs-banner" src={study.banner.src} alt={study.banner.alt} />
      </header>

      <section className="cs-band surface">
        <Reveal>
          <div className="wrap">
            <SectionLabel>Overview</SectionLabel>
            <div className="cs-overview">
              <h2>{study.overviewHeadline}</h2>
              <div className="aq-copy">
                {study.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <FadeImage className="cs-figure" src={study.overviewImage.src} alt={study.overviewImage.alt} />
          </div>
        </Reveal>
      </section>

      <section className="cs-band dark">
        <Reveal>
          <div className="wrap">
            <SectionLabel>The pages</SectionLabel>
            <p className="aq-intro aq-copy">{study.pagesIntro}</p>
            {study.pages.map((page) => (
              <PageBlock key={page.title} {...page} />
            ))}
          </div>
        </Reveal>
      </section>

      <section className="aq-system">
        <Reveal>
          <div className="wrap">
            <div className="aq-label">
              <p className="aq-kicker">Design system</p>
              <span className="aq-line" />
            </div>

            <div className="aq-board">
              <div>
                <p className="aq-board-eye">{study.board.eye}</p>
                <p className="aq-display">{study.board.title}</p>
                <p className="aq-board-copy">{study.board.body}</p>
              </div>
              <div className="aq-board-side">
                <p className="aq-board-eye">{study.board.buttonEye}</p>
                <span className="aq-btn">{study.board.button}</span>
                {study.board.notes.map((note, i) => (
                  <p
                    key={note}
                    className={i === study.board.notes.length - 1 ? 'aq-board-note aq-board-note-gap' : 'aq-board-note'}
                  >
                    {note}
                  </p>
                ))}
              </div>
            </div>

            <div className="aq-split aq-row">
              <h3 className="aq-heading">Colour</h3>
              <div>
                <p className="aq-body">{study.colourIntro}</p>
                <ul className="aq-swatches">
                  {study.swatches.map((s) => (
                    <li key={s.hex} className="aq-swatch">
                      <span className="aq-chip" style={{ background: s.fill }} />
                      <span>
                        <span className="aq-swatch-name">{s.name}</span>
                        <span className="aq-mono">{s.hex}</span>
                      </span>
                      <span className="aq-body">{s.job}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="aq-split aq-row">
              <h3 className="aq-heading">Typography</h3>
              <p className="aq-body">{study.typeIntro}</p>
            </div>

            <div className="aq-type">
              {study.typeRows.map((row) => (
                <div className="aq-split aq-type-row" key={row.meta}>
                  <p className="aq-type-meta">{row.meta}</p>
                  <p className={sampleClass[row.sample]}>{row.text}</p>
                </div>
              ))}
            </div>

            <div className="aq-split aq-row">
              <h3 className="aq-heading">Spacing</h3>
              <div className="aq-body aq-stack">
                {study.spacing.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="cs-band surface">
        <Reveal>
          <div className="wrap">
            <SectionLabel>Between pages</SectionLabel>
            <div className="cs-overview">
              <h2>{study.betweenHeadline}</h2>
              <div className="aq-copy">
                {study.between.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <FadeImage className="cs-figure" src={study.betweenImage.src} alt={study.betweenImage.alt} />
          </div>
        </Reveal>
      </section>

      <nav className="cs-next">
        <div className="wrap">
          <Link to={study.next.href} className="next-link">
            <span>Next Project</span>
            <strong>{study.next.name} →</strong>
          </Link>
        </div>
      </nav>
    </article>
  )
}