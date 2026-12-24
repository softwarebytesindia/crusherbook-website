import { useEffect } from "react";
import "./LegalPage.css";

const SITE = "https://crusherbook.com";
const PAGES = [
  ["/privacy-policy", "Privacy Policy"],
  ["/terms-and-conditions", "Terms and Conditions"],
  ["/refund-cancellation-policy", "Refund and Cancellation Policy"],
];

function setTag(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) el = document.head.appendChild(document.createElement(tag));
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

export default function LegalLayout({ path, heading, title, description, sections }) {
  const url = SITE + path;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = title;
    setTag('meta[name="description"]', "meta", { name: "description", content: description });
    setTag('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    setTag('meta[property="og:title"]', "meta", { property: "og:title", content: title });
    setTag('meta[property="og:description"]', "meta", { property: "og:description", content: description });
    setTag('meta[property="og:url"]', "meta", { property: "og:url", content: url });
  }, [title, description, url]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name: heading, item: url },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <header className="legal-head">
        <div className="legal-wrap">
          <nav aria-label="Breadcrumb">
            <ol className="legal-crumbs">
              <li><a href="/">Home</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{heading}</li>
            </ol>
          </nav>
          <h1>{heading}</h1>
          {/* <p>Last updated: 24 December 2026</p> */}
        </div>
      </header>

      <article className="legal-body">
        <div className="legal-wrap">
          {sections.map(([h, ...blocks]) => (
            <section key={h}>
              <h2>{h}</h2>
              {blocks.map((b, i) =>
                Array.isArray(b) ? (
                  <ul key={i}>{b.map((item) => <li key={item}>{item}</li>)}</ul>
                ) : (
                  <p key={i}>{b}</p>
                )
              )}
            </section>
          ))}

          <section>
            <h2>Contact us</h2>
            <p>CrusherBook (developed by SoftwareBytes), Shankar Nagar, Raipur, Chhattisgarh, India</p>
            <p>Email: <a href="mailto:softwarebytesindia@gmail.com">softwarebytesindia@gmail.com</a></p>
            <p>Phone: <a href="tel:+916264682508">+91 62646 82508</a>, <a href="tel:+919202469725">+91 92024 69725</a></p>
            <p><a href="https://wa.me/916264682508">Chat on WhatsApp</a></p>
          </section>

          <nav className="legal-links" aria-label="Policies">
            {PAGES.filter(([p]) => p !== path).map(([p, name]) => <a key={p} href={p}>{name}</a>)}
          </nav>
        </div>
      </article>
    </main>
  );
}
