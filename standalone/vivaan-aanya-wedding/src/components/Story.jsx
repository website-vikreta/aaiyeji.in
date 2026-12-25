import { wedding } from '../data/wedding'
import { Rose, Sprig } from './Ornaments'

export default function Story() {
  const { story } = wedding
  return (
    <section className="section story" id="story">
      <Sprig className="story-sprig" />
      <div className="section-inner">
        <header className="section-heading centered reveal">
          <span className="eyebrow">{story.overline}</span>
          <h2 className="display">
            {story.title} <em>{story.script}</em>
          </h2>
          <p className="section-lede">{story.lede}</p>
        </header>

        <div className="story-timeline reveal">
          <span className="story-line" aria-hidden="true">
            <i />
          </span>

          {story.chapters.map((chapter, index) => (
            <article className={`story-chapter ${index % 2 ? 'reverse' : ''}`} key={chapter.no}>
              <figure className="story-photo">
                <div className="story-photo-frame">
                  <img
                    src={chapter.image}
                    alt={chapter.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: chapter.position }}
                  />
                </div>
                <figcaption>{chapter.year}</figcaption>
              </figure>

              <div className="story-copy">
                <span className="story-no" aria-hidden="true">
                  {chapter.no}
                </span>
                <p className="story-place">{chapter.place}</p>
                <h3>{chapter.title}</h3>
                <p>{chapter.text}</p>
                <p className="story-note">
                  <i aria-hidden="true" />
                  {chapter.note}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="story-end reveal">
          <Rose />
          <p>The next chapter starts with you.</p>
        </div>
      </div>
    </section>
  )
}
