import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { IMAGES } from '../assetsMap';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#hero');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';
  const isCareersPage =
    location.pathname === '/careers' ||
    location.pathname === '/careers.html' ||
    location.pathname === '/jobs.html';
  const isRecruiterPage =
    location.pathname === '/recruiter' || location.pathname === '/recruiter.html';
  const isPrivacyPage =
    location.pathname === '/privacy-policy' || location.pathname === '/privacy-policy.html';

  // Sync body class for mobile nav drawer
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('mobile-nav-active');
    } else {
      document.body.classList.remove('mobile-nav-active');
    }
    return () => document.body.classList.remove('mobile-nav-active');
  }, [mobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Navmenu scrollspy when on HomePage
  useEffect(() => {
    if (!isHomePage) return;

    const sectionIds = ['#hero', '#about', '#cards', '#team', '#services', '#contact'];
    const handleScrollSpy = () => {
      const scrollPos = (window.pageYOffset || document.documentElement.scrollTop || 0) + 200;
      for (const id of sectionIds) {
        const el = document.querySelector(id);
        if (el && scrollPos >= el.offsetTop && scrollPos <= el.offsetTop + el.offsetHeight) {
          setActiveHash(id);
          break;
        }
      }
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [isHomePage]);

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (isHomePage) {
      const targetEl = document.querySelector(sectionId);
      if (targetEl) {
        const headerOffset = 72;
        const destY =
          targetEl.getBoundingClientRect().top +
          (window.pageYOffset || document.documentElement.scrollTop) -
          headerOffset;

        const isTouch =
          'ontouchstart' in window ||
          navigator.maxTouchPoints > 0 ||
          window.matchMedia('(pointer: coarse)').matches;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (window.smoothScrollTo && !isTouch && !reduced) {
          window.smoothScrollTo(destY);
        } else {
          window.scrollTo({ top: destY, behavior: 'smooth' });
        }
        setActiveHash(sectionId);
      }
    } else {
      navigate('/' + sectionId);
    }
  };

  return (
    <header id="header" className="header fixed-top">
      <div className="topbar d-flex align-items-center">
        <div className="container d-flex justify-content-center justify-content-md-between align-items-center">
          <div className="contact-info d-flex align-items-center">
            <i className="bi bi-envelope d-flex align-items-center">
              <a href="mailto:info@sourceone.in">info@sourceone.in</a>
            </i>
          </div>
          <div className="topbar-right d-none d-md-flex align-items-center">
            <span className="topbar-badge">24/7 Verified Support</span>
          </div>
        </div>
      </div>

      <div className="branding d-flex align-items-center">
        <div className="container position-relative d-flex align-items-center justify-content-between">
          <Link to="/" className="logo d-flex align-items-center">
            <img src={IMAGES.logo} alt="Sourceone Logo" />
            <h1 className="sitename">Sourceone</h1>
          </Link>

          <nav id="navmenu" className="navmenu d-flex align-items-center">
            <ul>
              <li>
                <a
                  href="#hero"
                  className={isHomePage && activeHash === '#hero' ? 'active' : ''}
                  onClick={(e) => handleSectionClick(e, '#hero')}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className={isHomePage && activeHash === '#about' ? 'active' : ''}
                  onClick={(e) => handleSectionClick(e, '#about')}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#cards"
                  className={isHomePage && activeHash === '#cards' ? 'active' : ''}
                  onClick={(e) => handleSectionClick(e, '#cards')}
                >
                  Why Us
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  className={isHomePage && activeHash === '#team' ? 'active' : ''}
                  onClick={(e) => handleSectionClick(e, '#team')}
                >
                  Our Team
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className={isHomePage && activeHash === '#services' ? 'active' : ''}
                  onClick={(e) => handleSectionClick(e, '#services')}
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className={isHomePage && activeHash === '#contact' ? 'active' : ''}
                  onClick={(e) => handleSectionClick(e, '#contact')}
                >
                  Contact
                </a>
              </li>
              <li>
                <Link to="/careers" className={isCareersPage ? 'active' : ''}>
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/recruiter" className={isRecruiterPage ? 'active' : ''}>
                  For Recruiters
                </Link>
              </li>
              {isPrivacyPage && (
                <li>
                  <Link to="/privacy-policy" className="active">
                    Privacy Policy
                  </Link>
                </li>
              )}
            </ul>
            <i
              className={`mobile-nav-toggle d-xl-none bi ${mobileMenuOpen ? 'bi-x' : 'bi-list'}`}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            />
          </nav>
        </div>
      </div>
    </header>
  );
}
