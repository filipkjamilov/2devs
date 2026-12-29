import Image from "next/image";
import logoColor from "@2devs/brand/logo/logo-color.svg";
import logoOnDark from "@2devs/brand/logo/logo-on-dark.svg";
import type { Content } from "@/content/types";
import { Chevrons } from "./Chevrons";
import { FleetOverview } from "./FleetOverview";

export function HomePage({ content }: { content: Content }) {
  const { nav, languageSwitch, hero, work, services, how, contact } = content;

  return (
    <>
      <a className="skip" href="#main">{content.skipLink}</a>
      <header className="top">
        <a href="#main">
          <Image src={logoColor} alt="2devs" width={132} height={32} loading="eager" />
        </a>
        <nav aria-label={content.menuLabel}>
          <a href="#work">{nav.work}</a>
          <a href="#services">{nav.services}</a>
          <a href="#how">{nav.how}</a>
          <a href="#contact">{nav.contact}</a>
        </nav>
        {/* A plain link: each language has its own root layout, so this is a full page load. */}
        <a
          className="lang"
          href={languageSwitch.href}
          lang={languageSwitch.locale}
          hrefLang={languageSwitch.locale}
          aria-label={`${languageSwitch.short}, ${languageSwitch.label}`}
        >
          {languageSwitch.short}
        </a>
      </header>

      <main id="main">
        <div className="hero">
          <div className="hero-copy">
            <h1>{hero.title}</h1>
            <p className="lead">{hero.lead}</p>
            <div className="actions">
              <a className="btn solid" href="#contact">{hero.start}</a>
              <a className="btn" href="#work">{hero.seeWork}</a>
            </div>
          </div>
          <div className="hero-art">
            <Chevrons second="var(--white)" />
          </div>
        </div>

        <section className="work" id="work">
          <h2>{work.title}</h2>
          <div className="feature">
            <div className="txt">
              <h3>{work.fleet.title}</h3>
              <p className="muted">{work.fleet.text}</p>
            </div>
            <FleetOverview labels={work.overview} />
          </div>
          <dl className="points">
            {work.points.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <div className="more">
            {work.more.map(({ title, text }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="services" id="services">
          <h2>{services.title}</h2>
          <dl>
            {services.items.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="how" id="how">
          <h2>{how.title}</h2>
          <ol>
            {how.steps.map(({ title, text }) => (
              <li key={title}>
                <Chevrons />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact" id="contact">
          <h2>{contact.title}</h2>
          <div className="grid">
            {contact.details.map(({ label, value }) => (
              <div key={label}>
                <b>{label}</b>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <Image src={logoOnDark} alt="2devs" width={112} height={27} />
        <p>{content.legal}</p>
      </footer>
    </>
  );
}
