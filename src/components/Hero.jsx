import { profile } from '../data/profile'

function AnimatedChars({ text, className = '', startDelay = 0 }) {
  const words = text.split(' ')

  return (
    <span className={className}>
      {words.map((word, wordIndex) => {
        const charsBefore = words
          .slice(0, wordIndex)
          .reduce((total, current) => total + current.length, 0)

        return (
          <span className="title-word" key={`${word}-${wordIndex}`}>
            {word.split('').map((char, charIndex) => (
              <span
                className="title-char"
                key={`${char}-${charIndex}`}
                style={{
                  '--char-delay': `${startDelay + (charsBefore + charIndex) * 42}ms`,
                }}
              >
                {char}
              </span>
            ))}
          </span>
        )
      })}
    </span>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Available for Upwork, Fiverr, and job roles</p>
          <h1>
            <AnimatedChars text={profile.name} className="title-name" />
            <em className="title-line">
              <AnimatedChars text="builds mobile products" />
              <AnimatedChars text="that feel finished." startDelay={420} />
            </em>
          </h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="btn" href="#work">
              View published apps
            </a>
            <a className="btn btn-ghost" href="#contact">
              Start a project
            </a>
          </div>
          <div className="hero-meta">
            <span>{profile.location}</span>
            <span>{profile.experienceYears} years experience</span>
            <span>English & Urdu</span>
          </div>
        </div>

        <aside className="hero-portrait">
          <div className="portrait-stage">
            <svg className="portrait-arc" viewBox="0 0 200 200" aria-hidden="true">
              <circle className="portrait-arc-track" cx="100" cy="100" r="94" transform="rotate(-90 100 100)" />
              <circle className="portrait-arc-draw" cx="100" cy="100" r="94" transform="rotate(-90 100 100)" />
            </svg>
            <div className="portrait-frame">
              <img src={profile.photo} alt="Husnain Ali, React Native Developer" />
            </div>
          </div>
          <p className="portrait-caption">{profile.title}</p>
        </aside>
      </div>

      <div className="container stats-row">
        {profile.stats.map((stat) => (
          <div className="stat" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
