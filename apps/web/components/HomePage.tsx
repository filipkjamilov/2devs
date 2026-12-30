import Image from "next/image";
import logoOnDark from "@2devs/brand/logo/logo-on-dark.svg";
import type { Content } from "@/content/types";
import { AppList } from "./AppList";
import { Chevrons } from "./Chevrons";
import { HeroStage } from "./HeroStage";
import { Marquee } from "./Marquee";
import { ProductPreview } from "./ProductPreview";
import { SiteList } from "./SiteList";

export function HomePage({ content }: { content: Content }) {
  const { nav, languageSwitch, hero, products, work, services, how, faq, contact } = content;
  // The header and the footer both link to these, in page order.
  const sections = [
    { href: "#products", label: nav.products },
    { href: "#work", label: nav.work },
    { href: "#services", label: nav.services },
    { href: "#how", label: nav.how },
    { href: "#faq", label: nav.faq },
  ];
  const mailto = contact.details.find(({ href }) => href?.startsWith("mailto:"))?.href;

  return (
    <>
      <a className="skip" href="#main">{content.skipLink}</a>
      <header className="top">
        <a href="#main">
          <Image src={logoOnDark} alt="2devs" width={132} height={32} loading="eager" />
        </a>
        <nav aria-label={content.menuLabel}>
          {sections.map(({ href, label }) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a className="btn solid" href="#contact">{hero.start}</a>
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
            <h1>
              {hero.title.map((line) => (
                <span key={line}><span>{line} </span></span>
              ))}
            </h1>
            <p className="lead">{hero.lead}</p>
            <div className="actions">
              <a className="btn solid" href="#contact">{hero.start}</a>
              <a className="btn" href="#work">{hero.seeWork}</a>
            </div>
          </div>
          <HeroStage products={products} work={work} />
        </div>

        <Marquee words={services.items.map(({ title }) => title)} />

        <section className="products" id="products">
          <h2>{products.title}</h2>
          <div className="product">
            <div className="product-text">
              <h3>{products.fleet.title}</h3>
              <p className="muted">{products.fleet.text}</p>
            </div>
            <ProductPreview id="fleet" title={products.fleet.title} labels={work.preview} />
          </div>
          <dl className="points">
            {products.points.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="work" id="work">
          <h2>{work.title}</h2>
          <AppList apps={work.apps} labels={work.preview} />
          <SiteList sites={work.websites} labels={work.preview} />
        </section>

        <section className="services" id="services">
          <h2>{services.title}</h2>
          <div className="stack">
            {services.items.map(({ title, text }) => (
              <div className="card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
                <Chevrons first="currentColor" second="currentColor" />
              </div>
            ))}
          </div>
          <div className="cta-row">
            <a className="btn solid" href="#contact">{hero.start}</a>
          </div>
        </section>

        <section className="how" id="how">
          <div className="pin">
            <h2>{how.title}</h2>
            <ol>
              {how.steps.map(({ title, text }, index) => (
                <li key={title}>
                  <span className="num" aria-hidden="true">{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="faq" id="faq">
          <h2>{faq.title}</h2>
          <div>
            {faq.items.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <h2>{contact.title}</h2>
          <div className="grid">
            {contact.details.map(({ label, value, href }) => (
              <div key={label}>
                <b>{label}</b>
                {href ? <a href={href}>{value}</a> : <span>{value}</span>}
              </div>
            ))}
          </div>
          {mailto && <a className="btn" href={mailto}>{contact.cta}</a>}
        </section>
      </main>

      <footer>
        <div className="foot">
          <Image src={logoOnDark} alt="2devs" width={112} height={27} />
          <ul className="foot-links">
            {sections.map(({ href, label }) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
}
