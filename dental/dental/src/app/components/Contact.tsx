import { site } from "@/lib/site";

const mapQuery = encodeURIComponent(site.mapQuery);

export default function Contact() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="site-container contact-row">
        <h2 id="contact-heading" className="display">Visit us in {site.city}</h2>
        <address>
          {site.addressLines.map(line => <span key={line}>{line}</span>)}
          <a className="inline-link" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">Get directions</a>
        </address>
        <div>
          <span>Give us a call</span>
          <a href={site.phoneHref}>{site.phoneDisplay}</a>
        </div>
        <div>
          {site.hours.map(line => <span key={line}>{line}</span>)}
        </div>
      </div>
      <div className="contact-map">
        <iframe title={`Map of ${site.mapQuery}`} src={`https://www.google.com/maps?q=${mapQuery}&z=14&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </section>
  );
}
