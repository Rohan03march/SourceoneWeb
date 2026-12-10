import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PLAY_STORE_APP_URL } from '../assetsMap';

export default function PrivacyPolicyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy - SourceOne Onboarding App | Sourceone';
  }, []);

  return (
    <>
      <section className="hero-privacy">
        <div className="container" data-aos="fade-up">
          <h1>Privacy Policy</h1>
          <p>SourceOne Onboarding Mobile &amp; Web Application</p>
          <span className="effective-date">
            <i className="bi bi-calendar-check me-1"></i> Effective Date: August 19, 2026 | Version
            1.0
          </span>
        </div>
      </section>

      <section className="privacy-container">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 mb-4 d-none d-lg-block">
              <div className="sticky-toc" data-aos="fade-up">
                <h4>
                  <i className="bi bi-list-nested me-2"></i>Quick Navigation
                </h4>
                <ul>
                  <li>
                    <a href="#overview">1. Overview &amp; Scope</a>
                  </li>
                  <li>
                    <a href="#information-collected">2. Information We Collect</a>
                  </li>
                  <li>
                    <a href="#camera-photos">3. Camera &amp; Facial Data</a>
                  </li>
                  <li>
                    <a href="#app-permissions">4. App Permissions Required</a>
                  </li>
                  <li>
                    <a href="#use-of-info">5. How We Use Information</a>
                  </li>
                  <li>
                    <a href="#data-sharing">6. Data Sharing &amp; Statutory Disclosure</a>
                  </li>
                  <li>
                    <a href="#data-security">7. Data Security &amp; Storage</a>
                  </li>
                  <li>
                    <a href="#retention-deletion">8. Data Retention &amp; Account Deletion</a>
                  </li>
                  <li>
                    <a href="#user-rights">9. Your Privacy Rights</a>
                  </li>
                  <li>
                    <a href="#children-privacy">10. Children&apos;s Privacy</a>
                  </li>
                  <li>
                    <a href="#contact-us">11. Contact Us &amp; DPO</a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-8">
              <div id="overview" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-shield-check"></i> 1. Overview &amp; Scope
                </h2>
                <p>
                  This Privacy Policy describes how <strong>SourceOne Management Services</strong>{' '}
                  (&quot;SourceOne&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
                  collects, uses, stores, protects, and discloses personal information when
                  candidates, employees, or authorized personnel access and use the{' '}
                  <strong>
                    <a
                      href={PLAY_STORE_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-danger"
                    >
                      SourceOne Onboarding / Picker &amp; Packer App
                    </a>
                  </strong>{' '}
                  and associated web services (&quot;App&quot;).
                </p>
                <div className="mb-3">
                  <a
                    href={PLAY_STORE_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-danger btn-sm rounded-pill"
                  >
                    <i className="bi bi-google-play me-1"></i> View on Google Play Store
                  </a>
                </div>
                <div className="info-box">
                  <p className="mb-0">
                    <strong>Important Notice:</strong> By downloading, installing, or logging into
                    the <strong>SourceOne Onboarding App</strong>, you consent to the collection
                    and processing of your personal information in accordance with this Privacy
                    Policy and applicable data protection laws, including the Indian Information
                    Technology Act, 2000, and the Digital Personal Data Protection (DPDP) Act.
                  </p>
                </div>
              </div>

              <div id="information-collected" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-person-lines-fill"></i> 2. Information We Collect
                </h2>
                <p>
                  To facilitate seamless employment onboarding, identity verification, background
                  check, and payroll processing, we collect the following categories of
                  information:
                </p>

                <h3>A. Personal Identification Information</h3>
                <ul>
                  <li>
                    <strong>Full Legal Name</strong>, Date of Birth, Gender, Father&apos;s Name,
                    Mother&apos;s Name, Spouse Name.
                  </li>
                  <li>
                    <strong>Contact Details:</strong> Mobile Phone Number, Email Address, Present
                    Residential Address, Permanent Address.
                  </li>
                  <li>
                    <strong>Emergency Contacts:</strong> Name, Relationship, and Phone Number of
                    designated emergency contacts.
                  </li>
                  <li>
                    <strong>Blood Group &amp; Marital Status.</strong>
                  </li>
                </ul>

                <h3>B. Government Identifiers &amp; Statutory Documents</h3>
                <ul>
                  <li>
                    <strong>Aadhaar Card:</strong> Card number, virtual ID, and digital scan/image
                    for identity verification.
                  </li>
                  <li>
                    <strong>Permanent Account Number (PAN):</strong> PAN number and document scan
                    for tax compliance.
                  </li>
                  <li>
                    <strong>Voter ID / Driving License / Passport:</strong> Identity and address
                    proof documents where applicable.
                  </li>
                  <li>
                    <strong>Bank Account Details:</strong> Bank Name, Account Number, Account Holder
                    Name, and IFSC Code (for salary deposit and payroll execution).
                  </li>
                  <li>
                    <strong>PF / ESIC Details:</strong> Universal Account Number (UAN), ESIC IP
                    Number, and prior employment details.
                  </li>
                </ul>

                <h3>C. Employment &amp; Educational Background</h3>
                <ul>
                  <li>
                    Resume/CV, educational qualification certificates, work experience certificates,
                    prior salary slips, and resignation/relieving letters.
                  </li>
                </ul>
              </div>

              <div id="camera-photos" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-camera"></i> 3. Camera Usage, Facial Data &amp; Photo
                  Verification
                </h2>
                <p>
                  The SourceOne Onboarding App requests access to your device&apos;s{' '}
                  <strong>Camera</strong> and <strong>Photo Gallery</strong> for specific identity
                  verification functions.
                </p>
                <ul>
                  <li>
                    <strong>Profile &amp; ID Photo Capture:</strong> You are required to capture a
                    live photo (selfie) or upload a photo to generate your official employee badge
                    and verify your physical identity.
                  </li>
                  <li>
                    <strong>Document Scanning:</strong> The camera is used to capture clean images
                    of mandatory onboarding documents (e.g., Aadhaar card, PAN card, bank passbook,
                    educational certificates).
                  </li>
                  <li>
                    <strong>Liveness &amp; Identity Check:</strong> Live facial images captured
                    during onboarding are used solely for candidate identity verification to prevent
                    impersonation and fraud.
                  </li>
                </ul>
                <div className="info-box">
                  <p className="mb-0">
                    <i className="bi bi-lock-fill me-2 text-danger"></i>
                    <strong>Facial Data Policy:</strong> Facial images and captured photos are
                    used strictly for identity verification and official employee ID generation. We{' '}
                    <strong>do not sell, rent, or trade</strong> your facial data or photo records
                    to third parties or advertising networks.
                  </p>
                </div>
              </div>

              <div id="app-permissions" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-key-fill"></i> 4. App Permissions Required &amp; Purpose
                </h2>
                <p>
                  When using the SourceOne Onboarding mobile application, the app may prompt you to
                  grant the following runtime permissions:
                </p>

                <div className="mb-3">
                  <span className="permission-badge">
                    <i className="bi bi-camera"></i> CAMERA
                  </span>
                  <p className="mb-2">
                    Required to take live profile photos/selfies and scan physical identity
                    documents (Aadhaar, PAN, Bank Passbook).
                  </p>
                </div>

                <div className="mb-3">
                  <span className="permission-badge">
                    <i className="bi bi-folder2-open"></i> STORAGE / MEDIA / READ_EXTERNAL_STORAGE
                  </span>
                  <p className="mb-2">
                    Required to select and upload document files (PDFs, images) stored on your
                    mobile device (e.g., resume, marksheet certificates).
                  </p>
                </div>

                <div className="mb-3">
                  <span className="permission-badge">
                    <i className="bi bi-geo-alt"></i> LOCATION (FINE/COARSE)
                  </span>
                  <p className="mb-2">
                    Used where required to verify address location or job deployment site during
                    physical onboarding verification.
                  </p>
                </div>

                <div className="mb-3">
                  <span className="permission-badge">
                    <i className="bi bi-bell"></i> NOTIFICATIONS
                  </span>
                  <p className="mb-0">
                    Used to deliver onboarding progress alerts, document verification status
                    updates, and operational notices.
                  </p>
                </div>
              </div>

              <div id="use-of-info" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-gear-wide-connected"></i> 5. How We Use Your Information
                </h2>
                <p>
                  We process your personal information strictly for legitimate employment and
                  operational purposes:
                </p>
                <ul>
                  <li>
                    <strong>Candidate Onboarding:</strong> Verifying identity, processing employment
                    applications, and conducting background checks.
                  </li>
                  <li>
                    <strong>Statutory Compliance:</strong> Enrolling employees into Employee
                    Provident Fund (EPF), Employee State Insurance (ESIC), Labour Welfare Fund, and
                    Income Tax deductions.
                  </li>
                  <li>
                    <strong>Payroll Processing:</strong> Disbursing salaries, allowances, and
                    managing direct bank transfers.
                  </li>
                  <li>
                    <strong>Operational Management:</strong> Creating employee records, managing
                    attendance, issuing official ID badges, and allocating work assignments.
                  </li>
                  <li>
                    <strong>Communication:</strong> Sending SMS, email, or in-app updates regarding
                    onboarding status, document corrections, or company announcements.
                  </li>
                </ul>
              </div>

              <div id="data-sharing" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-share-fill"></i> 6. Data Sharing &amp; Statutory Disclosures
                </h2>
                <p>
                  We respect your privacy and handle your data with strict confidentiality. We
                  share your information only under the following limited circumstances:
                </p>
                <ul>
                  <li>
                    <strong>Statutory &amp; Government Bodies:</strong> As mandated by law, data is
                    shared with government entities such as the Employees&apos; Provident Fund
                    Organisation (EPFO), ESIC, Income Tax Department, and relevant labor welfare
                    boards.
                  </li>
                  <li>
                    <strong>Client Deployment Organizations:</strong> For manpower and security
                    deployment, basic candidate profile details (Name, Photo, Qualification,
                    Verification status) may be shared with the client site where you are assigned
                    to work.
                  </li>
                  <li>
                    <strong>Service Providers &amp; Cloud Infrastructure:</strong> Secure cloud
                    servers, SMS/email gateway providers, and identity verification partners who
                    operate under binding confidentiality contracts.
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> If required by court order, law enforcement
                    investigation, or applicable legal process.
                  </li>
                </ul>
                <div className="info-box">
                  <p className="mb-0">
                    <strong>No Commercial Sale:</strong> SourceOne does <strong>NOT</strong> sell,
                    market, lease, or monetize your personal data to commercial advertisers or
                    third-party telemarketers under any circumstances.
                  </p>
                </div>
              </div>

              <div id="data-security" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-shield-lock-fill"></i> 7. Data Security &amp; Storage
                </h2>
                <p>
                  We implement robust technical and organizational security measures to protect your
                  personal data against unauthorized access, loss, alteration, or disclosure:
                </p>
                <ul>
                  <li>
                    <strong>Encryption in Transit:</strong> All data transmitted between the mobile
                    application and our servers is encrypted using standard Secure Sockets Layer /
                    Transport Layer Security (SSL/TLS) protocols.
                  </li>
                  <li>
                    <strong>Encryption at Rest:</strong> Sensitive data, stored documents, and
                    database entries are encrypted using industry-standard encryption algorithms.
                  </li>
                  <li>
                    <strong>Access Control:</strong> Strict role-based access controls (RBAC) ensure
                    that only authorized HR and compliance personnel can view candidate onboarding
                    documents.
                  </li>
                </ul>
              </div>

              <div id="retention-deletion" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-trash3-fill"></i> 8. Data Retention &amp; Account / Data
                  Deletion
                </h2>
                <p>
                  We retain candidate and employee personal data for as long as necessary to fulfill
                  the onboarding process, employment relationship, and legal statutory obligations
                  under applicable labor laws.
                </p>
                <h3>How to Request Account &amp; Data Deletion</h3>
                <p>
                  If you wish to request the deletion of your account or personal data collected
                  through the SourceOne Onboarding App, you can visit our dedicated{' '}
                  <Link
                    to="/delete-account"
                    className="text-danger font-weight-bold text-decoration-underline"
                  >
                    Account Deletion Request Page
                  </Link>{' '}
                  or follow these steps:
                </p>
                <ul>
                  <li>
                    Send an email to{' '}
                    <a href="mailto:info@sourceone.in" className="text-danger font-weight-bold">
                      info@sourceone.in
                    </a>{' '}
                    with the subject line{' '}
                    <strong>&quot;Account Deletion Request - SourceOne Onboarding App&quot;</strong>.
                  </li>
                  <li>
                    Include your Full Name, Registered Phone Number / Email Address, and
                    Employee/Candidate ID.
                  </li>
                  <li>
                    Our Data Compliance team will review and process your request within{' '}
                    <strong>7 to 15 business days</strong>.
                  </li>
                </ul>
                <div className="mt-3">
                  <Link
                    to="/delete-account"
                    className="btn btn-outline-danger btn-sm rounded-pill"
                  >
                    <i className="bi bi-trash3 me-1"></i> Go to Dedicated Account Deletion Page
                  </Link>
                </div>
                <div className="info-box mt-3">
                  <p className="mb-0">
                    <em>
                      Note: Statutory records (e.g., PF/ESI filings, tax records, legal employment
                      logs) may be retained beyond account deletion as required by Indian labor and
                      tax statutes.
                    </em>
                  </p>
                </div>
              </div>

              <div id="user-rights" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-person-check-fill"></i> 9. Your Rights &amp; Choices
                </h2>
                <p>
                  As a user of the SourceOne Onboarding App, you have the following rights regarding
                  your personal information:
                </p>
                <ul>
                  <li>
                    <strong>Access &amp; View:</strong> Review your profile details and uploaded
                    documents within the App.
                  </li>
                  <li>
                    <strong>Correction &amp; Updating:</strong> Request corrections to inaccurate or
                    outdated personal details.
                  </li>
                  <li>
                    <strong>Permission Revocation:</strong> Revoke app permissions (Camera, Storage,
                    Location) anytime through your mobile device system settings.
                  </li>
                  <li>
                    <strong>Consent Withdrawal:</strong> Withdraw consent for data processing,
                    subject to statutory employment conditions.
                  </li>
                </ul>
              </div>

              <div id="children-privacy" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-balloon-fill"></i> 10. Children&apos;s Privacy
                </h2>
                <p>
                  The SourceOne Onboarding App is intended strictly for employment candidate
                  onboarding and is restricted to individuals aged{' '}
                  <strong>18 years or older</strong>. We do not knowingly collect or solicit
                  personal information from minors under the age of 18.
                </p>
              </div>

              <div id="contact-us" className="privacy-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-envelope-paper-fill"></i> 11. Contact Us &amp; Data
                  Protection Officer
                </h2>
                <p>
                  If you have any questions, concerns, or grievances regarding this Privacy Policy
                  or our data handling practices, please reach out to us:
                </p>

                <div className="contact-card-box">
                  <h4 className="text-white mb-3">
                    <i className="bi bi-building me-2 text-danger"></i>SourceOne Management Services
                  </h4>
                  <p className="mb-2">
                    <i className="bi bi-geo-alt-fill text-danger me-2"></i>
                    <strong>Address:</strong> 49, MEC Rd, near ULLAS THEATER, Marappanapalya,
                    Yeswanthpur, Bengaluru, Karnataka 560022
                  </p>
                  <p className="mb-0">
                    <i className="bi bi-envelope-fill text-danger me-2"></i>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:info@sourceone.in">info@sourceone.in</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
