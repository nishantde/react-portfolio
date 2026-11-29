import { Link } from 'react-router-dom'
import { hocusfocus } from '../data/hocusfocus'
import Reveal from '../components/Reveal.jsx'
import FadeImage from '../components/FadeImage.jsx'
import HeroStagger from '../components/HeroStagger.jsx'
import SectionLabel from '../components/SectionLabel.jsx'

function Shot({ src, alt }) {
  return <FadeImage className="cs-figure hf-shot" src={src} alt={alt} />
}

export default function HocusFocus() {
  const study = hocusfocus

  return (
    <article>
      <header className="wrap cs-hero">
        <HeroStagger>
          <SectionLabel>{study.eyebrow}</SectionLabel>
          <h1 className="cs-title">{study.title}</h1>
          <p className="cs-lede">{study.lede}</p>
          <dl className="cs-meta hf-meta">
            {study.meta.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </HeroStagger>
        <FadeImage className="cs-banner hf-shot" src={study.banner.src} alt={study.banner.alt} />
      </header>

      <section className="cs-band surface">
        <Reveal>
          <div className="wrap">
            <SectionLabel>Overview</SectionLabel>
            <div className="cs-overview">
              <h2>{study.overviewTitle}</h2>
              <div className="hf-copy">
                {study.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <Shot src={study.overviewImage.src} alt={study.overviewImage.alt} />
          </div>
        </Reveal>
      </section>

      <section className="cs-band dark">
        <Reveal>
          <div className="wrap">
            <SectionLabel>The Challenge</SectionLabel>
            <div className="hf-cards hf-cards-3">
              {study.challenges.map((card) => (
                <article className="hf-card" key={card.n}>
                  <p className="hf-num">{card.n}</p>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="cs-band surface">
        <Reveal>
          <div className="wrap">
            <SectionLabel>Research & Discovery</SectionLabel>
            <h2 className="hf-statement">{study.researchTitle}</h2>
            <div className="hf-cards hf-cards-3">
              {study.needs.map((card) => (
                <article className="hf-card is-invert" key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>
            <p className="hf-note">{study.leftOut}</p>
            <Shot src={study.researchImage.src} alt={study.researchImage.alt} />
          </div>
        </Reveal>
      </section>

      <section className="cs-band dark">
        <Reveal>
          <div className="wrap">
            <SectionLabel>UX Strategy</SectionLabel>
            <div className="hf-map">
              <span className="hf-pill is-mark">HocusFocus</span>
              <span className="hf-stem" />
              <div className="hf-pills">
                {study.nav.map((item) => (
                  <span className="hf-pill" key={item}>{item}</span>
                ))}
              </div>
              <span className="hf-stem" />
              <div className="hf-pills">
                {study.utility.map((item) => (
                  <span className="hf-pill" key={item}>{item}</span>
                ))}
              </div>
            </div>
            <div className="hf-strategy">
              {study.strategy.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <Shot src={study.overlapImage.src} alt={study.overlapImage.alt} />
          </div>
        </Reveal>
      </section>

      <section className="cs-band surface">
        <Reveal>
          <div className="wrap">
            <SectionLabel>Visual Direction</SectionLabel>
            <div className="hf-visual">
              <article className="hf-card is-invert">
                <p className="eyebrow">Typography</p>
                <p className="hf-type-name">Outfit</p>
                <p className="hf-type-secondary">Inter</p>
                <p>
                  Outfit for headings and the name. Inter for the interface.
                  Both free, both quiet. This case study itself stays in Plus
                  Jakarta Sans, with the rest of the portfolio.
                </p>
              </article>
              <article className="hf-card is-invert">
                <p className="eyebrow">Color Palette</p>
                <ul className="hf-swatches">
                  {study.swatches.map((swatch) => (
                    <li key={swatch.hex}>
                      <span style={{ background: swatch.hex }} />
                      <strong>{swatch.name}</strong>
                      <em>{swatch.hex}</em>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="hf-card is-invert">
                <p className="eyebrow">Marks</p>
                <p className="hf-type-secondary">Hocus Focus</p>
                <p>{study.marks}</p>
              </article>
            </div>
            <Shot src={study.logoImage.src} alt={study.logoImage.alt} />
          </div>
        </Reveal>
      </section>

      <section className="cs-band dark">
        <Reveal>
          <div className="wrap">
            <SectionLabel>The Experience</SectionLabel>
            <Shot src={study.todayImage.src} alt={study.todayImage.alt} />
            <div className="hf-points">
              {study.experience.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            <div className="hf-shots">
              {study.shots.map((shot) => (
                <Shot key={shot.src} src={shot.src} alt={shot.alt} />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="cs-band surface">
        <Reveal>
          <div className="wrap">
            <SectionLabel>Front-end</SectionLabel>
            <div className="cs-overview hf-front-intro">
              <h2>{study.frontTitle}</h2>
              <p>{study.frontBody}</p>
            </div>
            <ol className="hf-build">
              {study.build.map((item) => (
                <li key={item.n}>
                  <p className="hf-num">{item.n}</p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
            <h3 className="hf-holds-title">What that still holds</h3>
            <div className="hf-cards hf-cards-3">
              {study.holds.map((card) => (
                <article className="hf-card is-invert" key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>
            <ul className="hf-stack">
              {study.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Shot src={study.behavingImage.src} alt={study.behavingImage.alt} />
          </div>
        </Reveal>
      </section>

      <section className="hf-learnings">
        <Reveal>
          <div className="wrap section">
            <SectionLabel>Key Learnings</SectionLabel>
            <div className="hf-learning-grid">
              {study.learnings.map((item, i) => (
                <article className="hf-learning-card" key={item.title}>
                  <p className="hf-num">{String(i + 1).padStart(2, '0')}</p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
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