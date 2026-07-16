import { useState } from 'react';
import { products, features, industries, certifications, countries } from './data.js';

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ['Home', 'Products', 'About', 'Certifications', 'Export', 'Contact'];

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="DS Root Fresh home">
        <span className="brand-mark">DS</span>
        <span>
          <strong>Root Fresh</strong>
          <small>Natural Food Exports</small>
        </span>
      </a>

      <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        <span />
        <span />
        <span />
      </button>

      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>
            {link}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <a className="phone-link" href="tel:+919999999999">+91 99999 99999</a>
        <a className="whatsapp-link" href="https://wa.me/919999999999">WhatsApp</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="eyebrow">Premium Indian Food Ingredients</p>
        <h1>Dehydrated vegetables, herbs, and fruit powders for global buyers.</h1>
        <p className="hero-text">
          Hygienically processed, export-ready food ingredients with consistent color, aroma, purity, and reliable
          bulk packaging for food manufacturers.
        </p>
        <div className="hero-actions">
          <a className="primary-btn" href="#products">View Products</a>
          <a className="secondary-btn" href="#contact">Get Quote</a>
        </div>
        <div className="trust-strip" aria-label="Key quality highlights">
          <span>100% Natural</span>
          <span>No Preservatives</span>
          <span>Export Quality</span>
        </div>
      </div>

      <div className="hero-visual" aria-label="Assorted dehydrated vegetables and powders">
        <div className="produce-bowl">
          <span className="slice tomato" />
          <span className="slice carrot" />
          <span className="slice spinach" />
          <span className="slice onion" />
          <span className="slice beet" />
          <span className="powder turmeric" />
          <span className="powder chili" />
          <span className="powder moringa" />
        </div>
        <div className="quality-card">
          <strong>ISO Grade</strong>
          <span>Cleaned, dried, sorted, packed</span>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="feature-band">
      {features.map((feature) => (
        <article className="feature-item" key={feature.title}>
          <span>{feature.icon}</span>
          <div>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function Products() {
  return (
    <section className="section-shell" id="products">
      <div className="section-heading">
        <p className="eyebrow">Top Products</p>
        <h2>Bulk ingredients for brands, processors, and exporters.</h2>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.name}>
            <div className={`product-art ${product.theme}`}>
              <span />
            </div>
            <div className="product-body">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="packs">
                {product.packs.map((pack) => (
                  <span key={pack}>{pack}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="why-section" id="about">
      <div className="section-shell why-grid">
        <div>
          <p className="eyebrow">Why Choose Us</p>
          <h2>Built for buyers who need quality that stays consistent shipment after shipment.</h2>
          <p>
            We source fresh produce, process it under controlled hygiene, and pack it for long shelf life while
            preserving natural taste, color, and nutrition.
          </p>
        </div>
        <div className="metrics">
          <div><strong>25+</strong><span>Product variants</span></div>
          <div><strong>12</strong><span>Export regions</span></div>
          <div><strong>500kg+</strong><span>Bulk order support</span></div>
          <div><strong>4-step</strong><span>Quality inspection</span></div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="section-shell" id="export">
      <div className="section-heading">
        <p className="eyebrow">Industries We Serve</p>
        <h2>Flexible ingredients for modern food businesses.</h2>
      </div>
      <div className="industry-grid">
        {industries.map((industry) => (
          <article className="industry-item" key={industry.title}>
            <span>{industry.icon}</span>
            <h3>{industry.title}</h3>
            <p>{industry.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="cert-section" id="certifications">
      <div className="section-shell cert-grid">
        <div>
          <p className="eyebrow">Certifications</p>
          <h2>Documentation and standards ready for export conversations.</h2>
        </div>
        <div className="cert-list">
          {certifications.map((cert) => (
            <span key={cert}>{cert}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExportMap() {
  return (
    <section className="section-shell export-panel">
      <div>
        <p className="eyebrow">Global Reach</p>
        <h2>Supplying dehydrated food ingredients across international markets.</h2>
        <div className="country-tags">
          {countries.map((country) => (
            <span key={country}>{country}</span>
          ))}
        </div>
      </div>
      <div className="map-card" aria-hidden="true">
        <span className="pin p1" />
        <span className="pin p2" />
        <span className="pin p3" />
        <span className="pin p4" />
        <span className="pin p5" />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-grid">
        <div>
          <p className="eyebrow">Get Quote</p>
          <h2>Tell us your product, quantity, and destination.</h2>
          <p>We will respond with available grades, pack sizes, lead time, and export documentation details.</p>
        </div>
        <form className="quote-form">
          <input type="text" placeholder="Name" aria-label="Name" />
          <input type="tel" placeholder="Phone" aria-label="Phone" />
          <input type="email" placeholder="Email" aria-label="Email" />
          <select aria-label="Product">
            <option>Product requirement</option>
            {products.slice(0, 6).map((product) => (
              <option key={product.name}>{product.name}</option>
            ))}
          </select>
          <textarea placeholder="Quantity, packaging, destination" aria-label="Message" />
          <button className="primary-btn" type="button">Request Quote</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="section-shell footer-grid">
        <div>
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">DS</span>
            <span>
              <strong>Root Fresh</strong>
              <small>Natural Food Exports</small>
            </span>
          </a>
          <p>Premium dehydrated vegetables, fruit powders, herbs, and food ingredients from India.</p>
        </div>
        <div>
          <h3>Products</h3>
          <a href="#products">Vegetable Flakes</a>
          <a href="#products">Fruit Powders</a>
          <a href="#products">Herbs & Spices</a>
        </div>
        <div>
          <h3>Contact</h3>
          <a href="tel:+919999999999">+91 99999 99999</a>
          <a href="mailto:sales@rootfresh.example">sales@rootfresh.example</a>
          <span>Gujarat, India</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Products />
        <WhyChooseUs />
        <Industries />
        <Certifications />
        <ExportMap />
        <Contact />
      </main>
      <Footer />
      <a className="floating-whatsapp" href="https://wa.me/919999999999" aria-label="Chat on WhatsApp">WA</a>
    </>
  );
}
