import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IMAGES, PLAY_STORE_APP_URL } from '../assetsMap';

export default function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  if (!isHomePage) {
    return (
      <footer id="footer" className="footer position-relative dark-background">
        <div className="container copyright text-center mt-4">
          <p>
            © <span>Copyright</span> <strong className="px-1 sitename">Sourceone</strong>{' '}
            <span>All Rights Reserved</span>
          </p>
          <div className="mt-2">
            <Link to="/recruiter" className="text-light text-decoration-underline me-3">
              For Recruiters
            </Link>
            <Link to="/careers" className="text-light text-decoration-underline me-3">
              Careers
            </Link>
            <a
              href={PLAY_STORE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light text-decoration-underline me-3"
            >
              <i className="bi bi-google-play me-1"></i>Picker &amp; Packer App
            </a>
            <Link to="/privacy-policy" className="text-light text-decoration-underline me-3">
              Privacy Policy
            </Link>
            <Link to="/delete-account" className="text-light text-decoration-underline me-3">
              Account Deletion
            </Link>
            <Link to="/#contact" className="text-light text-decoration-underline">
              Contact Us
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="footer" className="footer position-relative dark-background">
      <div className="footer-top">
        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-4 col-md-6 footer-about">
              <Link to="/" className="logo d-flex align-items-center">
                <img src={IMAGES.logo} alt="Sourceone Logo" />
                <h1 className="sitename">Sourceone</h1>
              </Link>
              <p>
                Sourceone is a premier facility management and workforce solutions provider
                headquartered in Bengaluru. We empower corporate hubs, e-commerce leaders, and
                industries with dependable manpower, certified security, and high-standard
                housekeeping.
              </p>
              <div className="social-links d-flex align-items-center">
                <a href="mailto:info@sourceone.in" title="Email Us">
                  <i className="bi bi-envelope-fill"></i>
                </a>
                <a
                  href="https://maps.google.com/?q=13.037173,77.574487"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View Location"
                >
                  <i className="bi bi-geo-alt-fill"></i>
                </a>
                <a
                  href={PLAY_STORE_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="SourceOne Picker & Packer App on Google Play"
                >
                  <i className="bi bi-google-play"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-2 col-md-3 col-6 footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <a href="#hero">
                    <i className="bi bi-chevron-right"></i> Home
                  </a>
                </li>
                <li>
                  <a href="#about">
                    <i className="bi bi-chevron-right"></i> About Us
                  </a>
                </li>
                <li>
                  <a href="#cards">
                    <i className="bi bi-chevron-right"></i> Why Us
                  </a>
                </li>
                <li>
                  <a href="#team">
                    <i className="bi bi-chevron-right"></i> Our Team
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <i className="bi bi-chevron-right"></i> Services
                  </a>
                </li>
                <li>
                  <Link to="/careers">
                    <i className="bi bi-chevron-right"></i> Careers
                  </Link>
                </li>
                <li>
                  <Link to="/recruiter">
                    <i className="bi bi-chevron-right"></i> For Recruiters
                  </Link>
                </li>
                <li>
                  <a href={PLAY_STORE_APP_URL} target="_blank" rel="noopener noreferrer">
                    <i className="bi bi-google-play"></i> Picker &amp; Packer App
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-3 col-6 footer-links">
              <h4>Our Services</h4>
              <ul>
                <li>
                  <a href="#services">
                    <i className="bi bi-chevron-right"></i> Manpower Supply
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <i className="bi bi-chevron-right"></i> Security Personnel
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <i className="bi bi-chevron-right"></i> Housekeeping Services
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <i className="bi bi-chevron-right"></i> Facility Management
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <i className="bi bi-chevron-right"></i> Statutory Compliance
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <i className="bi bi-chevron-right"></i> On-Demand Staffing
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-12 footer-contact">
              <h4>Bengaluru HQ</h4>
              <p>
                <strong>Sourceone Facility Solutions</strong>
                <br />
                2nd Floor, Thirumala Plaza, #7/1,
                <br />
                Sanjay Nagar Main Road, RMV 2nd Stage,
                <br />
                Bengaluru, Karnataka &ndash; 560094
              </p>
              <p className="mt-3">
                <strong>Email:</strong> <a href="mailto:info@sourceone.in">info@sourceone.in</a>
              </p>
              <p>
                <strong>Hours:</strong> Mon &ndash; Sat: 9:30 AM &ndash; 6:30 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container copyright text-center">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p className="mb-0">
            © Copyright <strong className="sitename">Sourceone</strong>. All Rights Reserved.
          </p>
          <div>
            <Link to="/recruiter" className="text-muted text-decoration-none me-3">
              <small>For Recruiters</small>
            </Link>
            <a
              href={PLAY_STORE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted text-decoration-none me-3"
            >
              <small>
                <i className="bi bi-google-play me-1"></i>Picker &amp; Packer App
              </small>
            </a>
            <Link to="/privacy-policy" className="text-muted text-decoration-none me-3">
              <small>Privacy Policy</small>
            </Link>
            <Link to="/delete-account" className="text-muted text-decoration-none me-3">
              <small>Account Deletion</small>
            </Link>
            <a href="#contact" className="text-muted text-decoration-none">
              <small>Support &amp; Inquiries</small>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
