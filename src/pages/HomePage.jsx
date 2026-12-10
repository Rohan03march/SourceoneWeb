import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Swiper from 'swiper/bundle';
import GLightbox from 'glightbox';
import emailjs from '@emailjs/browser';
import { IMAGES } from '../assetsMap';

const CAPABILITIES = [
  {
    num: '01',
    icon: 'bi-people-fill',
    title: 'Skilled Manpower',
    desc: 'Trained and dependable workforce across warehousing, assembly, logistics, and corporate administration.',
    delay: 100,
  },
  {
    num: '02',
    icon: 'bi-shield-lock-fill',
    title: 'Professional Security',
    desc: 'Disciplined, vigilant security personnel trained in perimeter control, access management, and asset security.',
    delay: 200,
  },
  {
    num: '03',
    icon: 'bi-stars',
    title: 'Quality Housekeeping',
    desc: 'Systematic, high-grade cleaning solutions that maintain clean, sanitized, and presentable work environments.',
    delay: 300,
  },
  {
    num: '04',
    icon: 'bi-award-fill',
    title: 'Trained & Certified Staff',
    desc: 'Comprehensive pre-deployment training in safety protocols, emergency handling, and operational SOPs.',
    delay: 400,
  },
  {
    num: '05',
    icon: 'bi-headset',
    title: 'Dedicated Field Support',
    desc: 'Proactive field managers and rapid replacement staff ensuring continuous operations without disruptions.',
    delay: 500,
  },
  {
    num: '06',
    icon: 'bi-patch-check-fill',
    title: 'Statutory Compliance',
    desc: 'Complete peace of mind with 100% PF, ESI, Minimum Wage compliance, transparent audits, and statutory filings.',
    delay: 600,
  },
];

const SERVICES = [
  {
    icon: 'bi-people-fill',
    title: 'Manpower Supply',
    desc: 'Reliable skilled, semi-skilled, and unskilled workforce tailored for warehousing, production, and corporate needs.',
    points: [
      'Warehouse & Logistics Associates',
      'Assembly & Production Line Workers',
      'Shift Staffing & Seasonal Scaling',
    ],
    delay: 100,
  },
  {
    icon: 'bi-shield-check',
    title: 'Security Services',
    desc: 'Vigilant, police-verified security personnel ensuring complete asset protection, discipline, and access management.',
    points: [
      'Manned Guarding & Gatekeeping',
      'Ingress/Egress & Material Movement Log',
      '24/7 Patrolling & Night Audits',
    ],
    delay: 200,
  },
  {
    icon: 'bi-stars',
    title: 'Housekeeping Services',
    desc: 'Professional cleaning and hygiene management maintaining spotless, sanitized, and organized work facilities.',
    points: [
      'Daily Corporate Office Sanitization',
      'Industrial & Warehouse Floor Cleaning',
      'Waste Management & Restroom Care',
    ],
    delay: 300,
  },
  {
    icon: 'bi-building-check',
    title: 'Facility Management',
    desc: 'Integrated facility administration ensuring smooth day-to-day operations and building infrastructure support.',
    points: [
      'Reception & Front Desk Support',
      'Mailroom & Pantry Management',
      'Multi-Site Coordination & Reporting',
    ],
    delay: 400,
  },
  {
    icon: 'bi-clipboard-check',
    title: 'Compliance & Supervision',
    desc: 'Strict regulatory adherence and field audits giving your business complete legal and operational peace of mind.',
    points: [
      '100% PF, ESI & Statutory Adherence',
      'Biometric Attendance Auditing',
      'Transparent Monthly Invoicing',
    ],
    delay: 500,
  },
  {
    icon: 'bi-headset',
    title: 'On-Demand Support',
    desc: 'Rapid response workforce deployment to manage emergency shortages, project surges, and sudden operational spikes.',
    points: [
      'Emergency Replacement Staff within Hours',
      'Festival & Event Surge Staffing',
      'Single Point Account Manager',
    ],
    delay: 600,
  },
];

export default function HomePage() {
  const clientsSwiperRef = useRef(null);
  const teamSwiperRef = useRef(null);
  const formRef = useRef(null);

  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    loading: false,
    sent: false,
    error: '',
  });

  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    }

    let clientsSwiper = null;
    if (clientsSwiperRef.current) {
      clientsSwiper = new Swiper(clientsSwiperRef.current, {
        loop: true,
        speed: 600,
        autoplay: { delay: 3500 },
        slidesPerView: 'auto',
        pagination: {
          el: '.clients-swiper-pagination',
          type: 'bullets',
          clickable: true,
        },
        breakpoints: {
          320: { slidesPerView: 2, spaceBetween: 20 },
          480: { slidesPerView: 3, spaceBetween: 24 },
          640: { slidesPerView: 4, spaceBetween: 28 },
          992: { slidesPerView: 6, spaceBetween: 30 },
        },
      });
    }

    let teamSwiper = null;
    if (teamSwiperRef.current) {
      teamSwiper = new Swiper(teamSwiperRef.current, {
        loop: true,
        speed: 600,
        autoplay: {
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        slidesPerView: 1.18,
        spaceBetween: 14,
        centeredSlides: false,
        pagination: {
          el: '.team-swiper-pagination',
          type: 'bullets',
          clickable: true,
        },
        navigation: {
          nextEl: '.team-nav-next',
          prevEl: '.team-nav-prev',
        },
        breakpoints: {
          480: { slidesPerView: 1.35, spaceBetween: 16 },
          768: { slidesPerView: 2.2, spaceBetween: 20 },
          992: { slidesPerView: 3, spaceBetween: 24 },
        },
      });
    }

    const lightbox = GLightbox({ selector: '.glightbox' });

    return () => {
      if (clientsSwiper && typeof clientsSwiper.destroy === 'function') {
        clientsSwiper.destroy(true, true);
      }
      if (teamSwiper && typeof teamSwiper.destroy === 'function') {
        teamSwiper.destroy(true, true);
      }
      if (lightbox && typeof lightbox.destroy === 'function') {
        lightbox.destroy();
      }
    };
  }, []);

  const handleCopyAddress = () => {
    const addr =
      '2nd Floor, Thirumala Plaza, 7/1, Sanjay Nagar Main Rd, Amarjyothi Layout, RMV 2nd Stage, Bengaluru, Karnataka 560094';

    const showSuccess = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(addr)
        .then(showSuccess)
        .catch(() => {
          const ta = document.createElement('textarea');
          ta.value = addr;
          ta.style.position = 'fixed';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          try {
            document.execCommand('copy');
            showSuccess();
          } catch (err) {
            console.error('Copy failed', err);
          }
          document.body.removeChild(ta);
        });
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    if (!serviceId || !templateId) {
      setFormState({
        loading: false,
        sent: false,
        error: 'Contact service is not configured. Please email info@sourceone.in directly.',
      });
      return;
    }

    setFormState({ loading: true, sent: false, error: '' });
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current);
      setFormState({ loading: false, sent: true, error: '' });
      formRef.current.reset();
    } catch (err) {
      setFormState({
        loading: false,
        sent: false,
        error: err?.text || 'Failed to send message. Please try again.',
      });
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section id="hero" className="hero section dark-background">
        <div className="hero-parallax-bg-wrapper">
          <img
            src={IMAGES.heroBg}
            alt="Sourceone Workforce Solutions"
            className="hero-parallax-bg"
            data-aos="fade-in"
          />
        </div>
        <div className="hero-ambient-orb hero-orb-1" data-parallax-speed="-0.18"></div>
        <div className="hero-ambient-orb hero-orb-2" data-parallax-speed="0.22"></div>

        <div className="container hero-parallax-content" data-aos="fade-up" data-aos-delay="100">
          <div className="row justify-content-start">
            <div className="col-lg-9 col-xl-8">
              <span className="hero-badge">
                <i className="bi bi-shield-check"></i> Premier Facility &amp; Workforce Partner
              </span>
              <h2>
                Integrated Manpower, <span className="hero-highlight">Security</span> &amp; Facility
                Support
              </h2>
              <p className="hero-desc">
                Dedicated, police-verified personnel and 24/7 supervised facility management ensuring
                smooth, secure, and compliant business operations across Karnataka.
              </p>
              <div className="hero-btns">
                <Link to="/recruiter" className="btn-hero-quote">
                  Hire Workforce <i className="bi bi-arrow-right"></i>
                </Link>
                <div className="hero-btns-sub">
                  <Link to="/careers" className="btn-hero-secondary btn-hero-jobs">
                    Active Jobs
                  </Link>
                  <a href="#services" className="btn-hero-secondary btn-hero-services">
                    Explore Services
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Stats Strip */}
          <div className="hero-stats-strip" data-aos="fade-up" data-aos-delay="250">
            <div className="row gy-3">
              <div className="col-6 col-lg-3">
                <div className="hero-stat-card">
                  <span className="hero-stat-number">
                    500<span>+</span>
                  </span>
                  <span className="hero-stat-label">Workforce Deployed</span>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="hero-stat-card">
                  <span className="hero-stat-number">
                    50<span>+</span>
                  </span>
                  <span className="hero-stat-label">Enterprise Clients</span>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="hero-stat-card">
                  <span className="hero-stat-number">
                    100<span>%</span>
                  </span>
                  <span className="hero-stat-label">Statutory Compliance</span>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="hero-stat-card">
                  <span className="hero-stat-number">
                    24<span>/7</span>
                  </span>
                  <span className="hero-stat-label">On-Site Supervision</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about section">
        <div className="section-ambient-orb about-orb-1" data-parallax-speed="0.18"></div>

        <div className="container section-title" data-aos="fade-up">
          <span>About Us</span>
          <h2>About Sourceone</h2>
          <p>
            Specializing in delivering dependable manpower, security, and facility solutions that
            empower businesses to operate safely and efficiently.
          </p>
        </div>

        <div className="container">
          <div className="row gy-5 align-items-center">
            <div className="col-lg-6 order-1 order-lg-2" data-aos="fade-up" data-aos-delay="200">
              <div className="about-img-frame">
                <img src={IMAGES.team1} className="img-fluid" alt="Sourceone Operations Team" />
                <div className="about-floating-badge">
                  <div className="badge-icon">
                    <i className="bi bi-trophy-fill"></i>
                  </div>
                  <div>
                    <h6 className="badge-title">10+ Years of Operational Excellence</h6>
                    <span className="badge-sub">Trusted by top supply-chain &amp; corporate leaders</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 order-2 order-lg-1 content" data-aos="fade-up" data-aos-delay="100">
              <span className="about-badge">
                <i className="bi bi-building-check me-1"></i> Total Facility Support
              </span>
              <h3>Complete Facility Management Under One Roof</h3>
              <p className="about-lead">
                We help businesses maintain productivity, safety, and pristine hygiene through
                standardized, professional facility support services tailored to your industry scale.
              </p>

              <div className="about-feature-box">
                <div className="feature-icon-badge">
                  <i className="bi bi-people-fill"></i>
                </div>
                <div className="feature-text">
                  <h5>Skilled &amp; Background-Verified Staff</h5>
                  <p>
                    Thoroughly trained and police-verified workforce aligned with your daily
                    operational and shift demands.
                  </p>
                </div>
              </div>

              <div className="about-feature-box">
                <div className="feature-icon-badge">
                  <i className="bi bi-shield-check"></i>
                </div>
                <div className="feature-text">
                  <h5>Strict Statutory Compliance</h5>
                  <p>
                    100% adherence to PF, ESI, Minimum Wages Act, labor laws, and statutory safety
                    standards with transparent billing.
                  </p>
                </div>
              </div>

              <div className="about-feature-box">
                <div className="feature-icon-badge">
                  <i className="bi bi-clock-history"></i>
                </div>
                <div className="feature-text">
                  <h5>Active 24/7 Field Supervision</h5>
                  <p>
                    Dedicated field officers conducting regular day and night audits to ensure zero
                    downtime and strict discipline.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cards Section (Core Capabilities) */}
      <section id="cards" className="cards section">
        <div className="section-ambient-orb cards-orb-1" data-parallax-speed="-0.14"></div>

        <div className="container section-title" data-aos="fade-up">
          <span>Why Us</span>
          <h2>Why Partner With Sourceone</h2>
          <p>
            Built on accountability, compliance, and rapid workforce mobilization to support
            businesses of any scale.
          </p>
        </div>

        <div className="container">
          <div className="row gy-4">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="col-lg-4 col-md-6"
                data-aos="fade-up"
                data-aos-delay={cap.delay}
              >
                <div className="capability-card">
                  <div className="cap-header">
                    <div className="cap-icon">
                      <i className={`bi ${cap.icon}`}></i>
                    </div>
                    <span className="cap-number">{cap.num}</span>
                  </div>
                  <h4>{cap.title}</h4>
                  <p>{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="clients section light-background">
        <div className="container section-title pb-2 mb-4" data-aos="fade-up">
          <span>Partners</span>
          <h2>Trusted by Leading Brands</h2>
          <p>
            Proudly powering daily operations for premier logistics leaders, enterprises, and
            manufacturing giants.
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="swiper init-swiper" ref={clientsSwiperRef}>
            <div className="swiper-wrapper align-items-center">
              {IMAGES.clients.map((client) => (
                <div className="swiper-slide" key={client.alt}>
                  <div className="client-logo-card">
                    <img src={client.src} className="img-fluid" alt={client.alt} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="about section">
        <div className="container section-title" data-aos="fade-up">
          <span>Our People</span>
          <h2>Meet Our Operations Team</h2>
          <p>
            A team driven by discipline, experience, and an unwavering commitment to operational
            excellence.
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="swiper init-swiper team-gallery-swiper" ref={teamSwiperRef}>
            <div className="swiper-wrapper">
              {IMAGES.teamGallery.map((item, idx) => (
                <div className="swiper-slide" key={idx}>
                  <div className="team-gallery-item">
                    <a href={item.src} className="glightbox" data-gallery="team-gallery">
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="team-slider-controls d-flex align-items-center justify-content-between mt-3">
              <div className="team-swiper-pagination swiper-pagination position-relative"></div>
              <div className="team-slider-nav-btns d-none d-md-flex align-items-center gap-2">
                <button className="team-nav-btn team-nav-prev" aria-label="Previous image">
                  <i className="bi bi-chevron-left"></i>
                </button>
                <button className="team-nav-btn team-nav-next" aria-label="Next image">
                  <i className="bi bi-chevron-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services section">
        <div className="section-ambient-orb services-orb-1" data-parallax-speed="0.16"></div>

        <div className="container section-title" data-aos="fade-up">
          <span>What We Do</span>
          <h2>Our Core Services</h2>
          <p>
            Comprehensive workforce and facility solutions engineered to optimize security,
            productivity, and cleanliness.
          </p>
        </div>

        <div className="container">
          <div className="row gy-4">
            {SERVICES.map((srv) => (
              <div
                key={srv.title}
                className="col-lg-4 col-md-6"
                data-aos="fade-up"
                data-aos-delay={srv.delay}
              >
                <div className="service-item">
                  <div className="icon">
                    <i className={`bi ${srv.icon}`}></i>
                  </div>
                  <h3>{srv.title}</h3>
                  <p>{srv.desc}</p>
                  <ul className="service-points">
                    {srv.points.map((pt) => (
                      <li key={pt}>
                        <i className="bi bi-check2"></i> {pt}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="service-cta">
                    Inquire Now <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact section">
        <div className="section-ambient-orb contact-orb-1" data-parallax-speed="-0.12"></div>

        <div className="container section-title" data-aos="fade-up">
          <span>Get In Touch</span>
          <h2>Contact Us</h2>
          <p>
            Partner with Sourceone for dependable manpower, security, and facility solutions.
            We&apos;re here to assist you.
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4 align-items-stretch">
            <div className="col-lg-6 col-md-6">
              <div
                className="info-item address-card d-flex flex-column h-100"
                data-aos="fade-up"
                data-aos-delay="150"
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="icon-wrapper">
                    <i className="bi bi-geo-alt-fill"></i>
                  </div>
                  <span className="contact-pill">
                    <i className="bi bi-building"></i> Corporate HQ
                  </span>
                </div>
                <h3>Our Office</h3>
                <div className="address-content mb-3">
                  <p className="address-primary mb-1">
                    <strong>Thirumala Plaza, 2nd Floor</strong>
                  </p>
                  <p className="address-details mb-0" id="address">
                    #7/1, Sanjay Nagar Main Road, Amarjyothi Layout,
                    <br />
                    RMV 2nd Stage, Bengaluru, Karnataka &ndash; 560094
                  </p>
                </div>
                <div className="address-actions mt-auto">
                  <a
                    href="https://maps.google.com/?q=13.037173,77.574487"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action-primary"
                  >
                    <i className="bi bi-compass"></i> Directions
                  </a>
                  <button
                    type="button"
                    className={`btn-action-outline btn-copy-address ${copied ? 'copied' : ''}`}
                    onClick={handleCopyAddress}
                    title="Copy address to clipboard"
                  >
                    <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'}`}></i>{' '}
                    <span>{copied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div
                className="info-item d-flex flex-column h-100"
                data-aos="fade-up"
                data-aos-delay="250"
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="icon-wrapper">
                    <i className="bi bi-envelope-fill"></i>
                  </div>
                  <span className="contact-pill">
                    <i className="bi bi-envelope-check"></i> Official Inquiries
                  </span>
                </div>
                <h3>Email Us</h3>
                <div className="contact-links-list mb-3">
                  <a href="mailto:info@sourceone.in" className="contact-link">
                    <i className="bi bi-envelope me-2 text-accent"></i>info@sourceone.in
                  </a>
                </div>
                <span className="contact-subnote mt-auto">
                  <i className="bi bi-lightning-charge me-1 text-accent"></i> Quick Response
                  Guaranteed
                </span>
              </div>
            </div>
          </div>

          <div className="row gy-4 mt-3 align-items-stretch">
            <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
              <div className="map-card h-100">
                <div className="map-card-header">
                  <div className="map-header-info">
                    <div className="map-pin-pulse">
                      <i className="bi bi-geo-alt-fill"></i>
                    </div>
                    <div>
                      <h5 className="map-header-title">Sourceone Headquarters</h5>
                      <span className="map-header-sub">Sanjay Nagar Main Rd &bull; RMV 2nd Stage</span>
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=13.037173,77.574487"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-map-directions"
                  >
                    <i className="bi bi-box-arrow-up-right me-1"></i> Open Maps
                  </a>
                </div>
                <div className="map-viewport">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d497337.14958789916!2d77.29529024959676!3d13.134213073641186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17e88bce5ae3%3A0xf89741bbba6abfc3!2sSRI%20THIRUMALA%20MEDICALS!5e0!3m2!1sen!2sin!4v1792316506598!5m2!1sen!2sin"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="Sourceone Office Map Location"
                  ></iframe>
                  <div className="map-badge-overlay">
                    <span className="pulse-indicator"></span>
                    <span>Sourceone HQ</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6" data-aos="fade-up" data-aos-delay="300">
              <form
                ref={formRef}
                id="contact-form"
                className="php-email-form d-flex flex-column h-100"
                onSubmit={handleContactSubmit}
              >
                <div className="form-card-header mb-4">
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className="form-header-badge">
                      <i className="bi bi-chat-dots-fill"></i>
                    </span>
                    <h4 className="form-card-title mb-0">Send Us a Message</h4>
                  </div>
                  <p className="form-card-subtitle mb-0">
                    Have an inquiry or project requirement? Let&apos;s discuss how we can assist
                    you.
                  </p>
                </div>

                <div className="row gy-3">
                  <div className="col-md-6">
                    <label className="form-field-label">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <div className="input-icon-group">
                      <i className="bi bi-person input-icon"></i>
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Enter full name"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-field-label">
                      Your Email <span className="text-accent">*</span>
                    </label>
                    <div className="input-icon-group">
                      <i className="bi bi-envelope input-icon"></i>
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter email address"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-12">
                    <label className="form-field-label">
                      Subject <span className="text-accent">*</span>
                    </label>
                    <div className="input-icon-group">
                      <i className="bi bi-chat-square-text input-icon"></i>
                      <input
                        type="text"
                        name="subject"
                        className="form-control"
                        placeholder="E.g., Manpower / Security Requirement"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-12">
                    <label className="form-field-label">
                      Message <span className="text-accent">*</span>
                    </label>
                    <div className="input-icon-group">
                      <i className="bi bi-pencil-square input-icon textarea-icon"></i>
                      <textarea
                        name="message"
                        className="form-control"
                        rows="5"
                        placeholder="Please describe your requirements or inquiry..."
                        required
                      ></textarea>
                    </div>
                  </div>

                  <div className="col-md-12 text-center mt-3">
                    {formState.loading && (
                      <div className="loading" style={{ display: 'block' }}>
                        Loading
                      </div>
                    )}
                    {formState.error && (
                      <div className="error-message" style={{ display: 'block' }}>
                        {formState.error}
                      </div>
                    )}
                    {formState.sent && (
                      <div className="sent-message" style={{ display: 'block' }}>
                        Your message has been sent. Thank you!
                      </div>
                    )}

                    <button type="submit" className="btn-submit-message" disabled={formState.loading}>
                      <span>{formState.loading ? 'Sending...' : 'Send Message'}</span>
                      <i className="bi bi-send-fill ms-1"></i>
                    </button>
                  </div>

                  <div className="col-md-12 text-center mt-1">
                    <small className="form-security-note">
                      <i className="bi bi-shield-check text-accent me-1"></i> Your information is
                      kept strictly confidential.
                    </small>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
