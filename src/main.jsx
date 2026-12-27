import React, { useEffect, useState } from 'react';
import { useLayoutEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const nav = [
  { label: 'Home', href: 'https://www.vinyl-fencing.ca/' },
  { label: 'About Us', href: 'https://www.vinyl-fencing.ca/about-vinyl-fencing/' },
  {
    label: 'Services',
    href: '#',
    children: [
      ['Fencing', 'https://www.vinyl-fencing.ca/vinyl-fencing/'],
      ['Decking', 'https://www.vinyl-fencing.ca/vinyl-decking/'],
      ['Railing', 'https://www.vinyl-fencing.ca/vinyl-railing/'],
      ['Trellis', 'https://www.vinyl-fencing.ca/vinyl-trellis/'],
      ['Arbors', 'https://www.vinyl-fencing.ca/vinyl-arbors/'],
      ['Vinyl Gates', 'https://www.vinyl-fencing.ca/gates/'],
      ['Outdoor Vinyl Showers', 'https://www.vinyl-fencing.ca/vinyl-showers/'],
    ],
  },
  {
    label: 'Galleries',
    href: '#',
    children: [
      ['Fencing and Decking', 'https://www.vinyl-fencing.ca/vinyl-fencing-decking-gallery/'],
      ['Trellis and Arbors', 'https://www.vinyl-fencing.ca/trellis-and-arbors-gallery/'],
      ['Vinyl Furniture', 'https://www.vinyl-fencing.ca/outdoor-furniture-gallery/'],
      ['Vinyl Railings', 'https://www.vinyl-fencing.ca/vinyl-railings-posts-gallery/'],
      ['Vinyl Pergola Gallery', 'https://www.vinyl-fencing.ca/vinyl-pergola-gallery/'],
    ],
  },
  {
    label: "FAQ'S",
    href: '#',
    children: [
      ['General Questions', 'https://www.vinyl-fencing.ca/faqs/'],
      ['Vinyl Fencing Versus Wood', 'https://www.vinyl-fencing.ca/vinyl-fencing-versus-wood-fencing/'],
      ['Vinyl Railing Versus Wood', 'https://www.vinyl-fencing.ca/vinyl-railing-versus-wooden-railing/'],
      ['Vinyl Pergola Versus Wood', 'https://www.vinyl-fencing.ca/vinyl-pergola-versus-wooden/'],
    ],
  },
  { label: 'Testimonials', href: 'https://www.vinyl-fencing.ca/testimonials/' },
  { label: 'Blog', href: 'https://www.vinyl-fencing.ca/blog/' },
  { label: 'Contact Us', href: 'https://www.vinyl-fencing.ca/contact-us/' },
];

const products = [
  {
    title: 'Vinyl Fencing & Decking',
    image: asset('images/fencing-original.png'),
    href: 'https://www.vinyl-fencing.ca//vinyl-fencing/',
    text: 'Professional vinyl fencing and vinyl decking installation for both residential and commercial clients. Specializing in vinyl privacy fences, semi-privacy, picket, ornamental, and sound barrier walls.',
  },
  {
    title: 'Custom Vinyl Pergolas',
    image: asset('images/pergola-gallery.webp'),
    href: 'https://www.vinyl-fencing.ca/vinyl-gazebos-pergolas-gallery/',
    text: 'Our maintenance-free, custom vinyl pergolas can offer endless possibilities and are in a variety of shapes and sizes for your outdoor living space.',
  },
  {
    title: 'Vinyl Railings & Post Wraps',
    image: asset('images/railing-original.png'),
    href: 'https://www.vinyl-fencing.ca/vinyl-railing/',
    text: 'Maintenance-free vinyl railings and posts come in a variety of shapes, sizes, and colours for homes to high-rises.',
  },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="brand" href={import.meta.env.BASE_URL} aria-label="Vinyl Fencing home">
        <img src={asset('images/logo.png')} alt="Vinyl Fencing" />
      </a>
      <button
        className="menu-button"
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
      <nav className="main-nav" aria-label="Main navigation" data-open={open}>
        {nav.map((item) =>
          item.children ? (
            <div className={`nav-item ${openSubmenu === item.label ? 'is-open' : ''}`} key={item.label}>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={openSubmenu === item.label}
                onClick={() => setOpenSubmenu((label) => label === item.label ? null : item.label)}
              >
                {item.label} <ChevronDown size={14} />
              </button>
              <span className="nav-group-label">{item.label}</span>
              <div className="nav-dropdown">
                {item.children.map(([label, href]) => (
                  <a href={href} key={label}>{label}</a>
                ))}
              </div>
            </div>
          ) : (
            <a href={item.href} key={item.label}>{item.label}</a>
          )
        )}
      </nav>
      <a className="header-phone" href="tel:+19058940592">
        <Phone size={17} />
        <span>(905) 894-0592</span>
      </a>
    </header>
  );
}

function Hero() {
  const words = ['Fencing', 'Decking', 'Railings'];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setWordIndex((index) => (index + 1) % words.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <video className="hero-video" autoPlay muted loop playsInline poster={asset('images/hero-poster.jpg')}>
        <source src={asset('images/hero.mp4')} type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="hero-kicker">Serving Niagara since 1992</p>
        <h1 id="hero-title">
          <span>Premium Vinyl</span>
          <span className="word-highlight" aria-live="polite">
            <span key={words[wordIndex]} className="rotating-word">{words[wordIndex]}</span>
          </span>
        </h1>
        <p className="hero-subtitle">Building It Better with Vinyl at Vinyl-Fencing.ca!</p>
        <a className="quote-button" href="https://www.vinyl-fencing.ca/free-quote/">Get Your Free Quote Now</a>
      </div>
      <a className="hero-learn" href="#products">
        <span>Explore</span>
        <ChevronDown size={18} />
      </a>
    </section>
  );
}

function ProductSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=240%',
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
          timeline.to(trackRef.current, {
            x: () => {
              const track = trackRef.current;
              const stage = track.parentElement;
              return -(track.scrollWidth - stage.clientWidth);
            },
            ease: 'none',
          });
          timeline.to('.editorial-progress span', {
            scaleX: 3,
            transformOrigin: 'left center',
            ease: 'none',
          }, 0);
        }, sectionRef);
        requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => ctx.revert();
      });
    return () => media.revert();
  }, []);

  return (
    <section className="products editorial-products" id="products" ref={sectionRef} aria-labelledby="products-title">
      <div className="editorial-heading">
        <p>Professional - Custom - Innovative - Outdoor Living</p>
        <h2 id="products-title">Vinyl Fencing Installation in Niagara Region</h2>
        <div className="editorial-progress" aria-hidden="true"><span /></div>
      </div>
      <div className="editorial-stage">
        <div className="editorial-track" ref={trackRef}>
          {products.map((product, index) => (
            <article className={`editorial-card editorial-card-${index + 1}`} key={product.title}>
              <a className="editorial-image" href={product.href} aria-label={product.title}>
                <img src={product.image} alt="" />
              </a>
              <div className="editorial-copy">
                <span className="slide-index">0{index + 1}</span>
                <h3><a href={product.href}>{product.title}</a></h3>
                <p>{product.text}</p>
                <a className="text-link" href={product.href}>View details</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MissionSection() {
  return (
    <section className="mission" aria-labelledby="mission-title">
      <div className="mission-visual">
        <div className="mission-image">
          <img src={asset('images/mission-original.jpg')} alt="White picket fence outside a house in winter" />
        </div>
        <p className="mission-caption">Since 1992 · Niagara Region</p>
      </div>
      <div className="mission-copy">
        <p className="mission-label">Locally owned</p>
        <h2 id="mission-title">Recognize the Importance of Buying Local</h2>
        <div className="mission-group">
          <p>Since 1992, Vinyl-Fencing.ca has proudly served homeowners and businesses throughout the Niagara Region and Southern Ontario, providing high-quality vinyl fencing, privacy fences, railings, gates, gazebos, and pergolas. With more than 30 years of experience, we specialize in custom vinyl fence manufacturing and professional installation, delivering beautiful, durable, and virtually maintenance-free products designed to enhance your property’s appearance, privacy, and value.</p>
        </div>
        <div className="mission-group">
          <p>We believe a fence should do more than provide privacy and security. It should complement the architecture of your home, reflect your personal style, and enhance your property’s overall curb appeal. We take the time to educate customers about styles, colours, and textures, including vinyl fencing that captures the natural beauty of wood without ongoing maintenance.</p>
        </div>
        <div className="mission-group">
          <p>As a locally owned business, we understand Niagara’s soil conditions, high water tables, seasonal frost, and weather influenced by Lake Erie, Lake Ontario, and the Niagara Escarpment. These factors contribute to changing wind patterns and localized weather conditions that affect fence installations.</p>
        </div>
        <div className="mission-group">
          <p>When you choose Vinyl-Fencing.ca, you’re choosing a locally owned business that takes pride in quality materials, skilled craftsmanship, honest advice, and personal service. Our commitment is simple: to provide beautiful, long-lasting vinyl fencing that protects your investment and stands the test of time.</p>
        </div>
        <a className="text-link" href="https://www.vinyl-fencing.ca/about-vinyl-fencing/">About Vinyl-Fencing.ca</a>
      </div>
    </section>
  );
}

function LocalSection() {
  const communities = [
    'Fort Erie',
    'Ridgeway',
    'Crystal Beach',
    'Port Colborne',
    'Welland',
    'Niagara Falls',
    'St. Catharines',
    'Niagara-on-the-Lake',
  ];
  return (
    <section className="local">
      <div>
        <p className="local-label">Niagara & Southern Ontario</p>
        <h2>Local knowledge for lasting installations.</h2>
      </div>
      <div className="local-index">
        <p className="local-intro">We’re proud to serve communities throughout Niagara, including:</p>
        <ul aria-label="Niagara communities we serve">
          {communities.map((community) => <li key={community}>{community}</li>)}
        </ul>
        <p className="local-note">We also undertake larger residential and commercial projects in Toronto and the Greater Toronto Area (GTA).</p>
      </div>
    </section>
  );
}

function CommitmentSection() {
  return (
    <section className="commitment">
      <p>Our commitment is simple:</p>
      <h2>To provide beautiful, long-lasting vinyl fencing that enhances your property, protects your investment, and stands the test of time.</h2>
      <a className="quote-button quote-button-dark" href="https://www.vinyl-fencing.ca/free-quote/">Get a Free Quote <ArrowUpRight size={18} aria-hidden="true" /></a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <img src={asset('images/footer-emblem.png')} alt="Vinyl Fencing since 1992" />
          <p>&copy; 2026 All Rights Reserved<br />www.vinyl-fencing.ca</p>
        </div>
        <div>
          <h3>Contact Info</h3>
          <a href="tel:+19058940592">(905) 894-0592</a>
          <a href="tel:+18665684695">1-866-56-VINYL</a>
        </div>
        <address>
          <h3>Location</h3>
          Vinyl Fencing<br />
          3791 Hibbard St.<br />
          Ridgeway, ON<br />
          L0S 1N0 Canada
        </address>
        <div className="affiliate">
          <h3>Affiliates</h3>
          <img src={asset('images/td.png')} alt="TD Canada Trust" />
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductSection />
        <MissionSection />
        <LocalSection />
        <CommitmentSection />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
