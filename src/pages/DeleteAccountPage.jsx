import React, { useEffect } from 'react';

export default function DeleteAccountPage() {
  useEffect(() => {
    document.title = 'Account & Data Deletion - SourceOne Onboarding App | Sourceone';
  }, []);

  const mailtoHref =
    'mailto:info@sourceone.in?subject=Account%20Deletion%20Request%20-%20SourceOne%20Onboarding%20App&body=Hello%20SourceOne%20Team%2C%0A%0AI%20would%20like%20to%20request%20the%20permanent%20deletion%20of%20my%20account%20and%20all%20associated%20data%20from%20the%20SourceOne%20Onboarding%20App.%0A%0AMy%20Details%3A%0A-%20Full%20Name%3A%20%0A-%20Registered%20Mobile%20Number%3A%20%0A-%20Registered%20Email%3A%20%0A-%20Candidate%2FEmployee%20ID%20(if%20any)%3A%20%0A%0AThank%20you.';

  return (
    <>
      <section className="hero-deletion">
        <div className="container" data-aos="fade-up">
          <h1>Account &amp; Data Deletion</h1>
          <p>SourceOne Onboarding Mobile &amp; Web Application</p>
        </div>
      </section>

      <section className="deletion-container">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="deletion-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-trash3-fill"></i> Requesting Account &amp; Data Deletion
                </h2>
                <p>
                  At <strong>SourceOne Management Services</strong>, we respect your right to
                  privacy and control over your personal data. If you have registered on or used the{' '}
                  <strong>SourceOne Onboarding App</strong> and wish to delete your account along
                  with all associated personal information, you can submit a deletion request by
                  following the procedure outlined below.
                </p>
                <div className="info-alert">
                  <h4>
                    <i className="bi bi-shield-exclamation me-2"></i>Permanent Data Removal
                  </h4>
                  <p>
                    Once your account deletion request is verified and processed,{' '}
                    <strong>
                      all your personal data, uploaded documents, profile details, and account
                      credentials will be permanently erased
                    </strong>{' '}
                    from our active databases and servers.
                  </p>
                </div>
              </div>

              <div className="deletion-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-list-check"></i> Step-by-Step Deletion Process
                </h2>

                <div className="step-box">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h3>Compose an Email Request</h3>
                    <p>
                      Send an email directly from your registered email address to{' '}
                      <strong>
                        <a
                          href="mailto:info@sourceone.in"
                          style={{ color: '#ff6b8b', fontWeight: 600 }}
                        >
                          info@sourceone.in
                        </a>
                      </strong>
                      .
                    </p>
                  </div>
                </div>

                <div className="step-box">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h3>Set the Email Subject Line</h3>
                    <p>
                      Use the subject line:{' '}
                      <strong>
                        &quot;Account Deletion Request - SourceOne Onboarding App&quot;
                      </strong>
                      .
                    </p>
                  </div>
                </div>

                <div className="step-box">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h3>Provide Identification Details</h3>
                    <p>
                      Include the following details in your email body to help us locate your
                      account:
                    </p>
                    <ul className="mt-2 mb-0 text-white-50" style={{ fontSize: '14px' }}>
                      <li>Full Legal Name</li>
                      <li>Registered Mobile Number</li>
                      <li>Registered Email Address</li>
                      <li>Candidate / Employee ID (if assigned)</li>
                    </ul>
                  </div>
                </div>

                <div className="step-box">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h3>Verification &amp; Processing</h3>
                    <p>
                      Our Data Compliance team will verify your identity and process the complete
                      deletion of your account and personal data within{' '}
                      <strong>7 to 15 business days</strong>. You will receive a confirmation email
                      upon completion.
                    </p>
                  </div>
                </div>

                <div className="action-btn-container">
                  <a href={mailtoHref} className="email-btn">
                    <i className="bi bi-envelope-at-fill"></i> Send Account Deletion Request Email
                  </a>
                </div>
              </div>

              <div className="deletion-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-x-circle-fill"></i> What Data Will Be Permanently Deleted?
                </h2>
                <p>
                  Upon processing your deletion request, the following information associated with
                  your account will be permanently removed from our active storage systems:
                </p>

                <div className="deleted-items-grid">
                  <div className="deleted-item-card">
                    <i className="bi bi-person-badge"></i>
                    <span>Personal Profile &amp; Identification</span>
                  </div>
                  <div className="deleted-item-card">
                    <i className="bi bi-card-heading"></i>
                    <span>Government ID Copies (Aadhaar, PAN, Passport)</span>
                  </div>
                  <div className="deleted-item-card">
                    <i className="bi bi-camera"></i>
                    <span>Facial Verification Photos &amp; Selfies</span>
                  </div>
                  <div className="deleted-item-card">
                    <i className="bi bi-bank"></i>
                    <span>Bank Account Details &amp; IFSC</span>
                  </div>
                  <div className="deleted-item-card">
                    <i className="bi bi-file-earmark-text"></i>
                    <span>Uploaded Certificates &amp; Resumes</span>
                  </div>
                  <div className="deleted-item-card">
                    <i className="bi bi-telephone"></i>
                    <span>Phone Number &amp; Contact Logs</span>
                  </div>
                  <div className="deleted-item-card">
                    <i className="bi bi-geo-alt"></i>
                    <span>Address &amp; Location Records</span>
                  </div>
                  <div className="deleted-item-card">
                    <i className="bi bi-key"></i>
                    <span>App Login Credentials &amp; Tokens</span>
                  </div>
                </div>
              </div>

              <div className="deletion-card" data-aos="fade-up">
                <h2>
                  <i className="bi bi-file-earmark-lock-fill"></i> Statutory &amp; Legal Retention
                  Exceptions
                </h2>
                <p>
                  In accordance with Indian labor statutes and tax regulations, certain records
                  related to past employment, statutory contributions (PF/ESIC filings, Income Tax
                  deductions), and legal audits may be retained in encrypted archives for the
                  minimum retention period mandated by law. These records will not be used for any
                  operational, commercial, or active processing purposes.
                </p>
              </div>

              <div className="deletion-card text-center" data-aos="fade-up">
                <h2>
                  <i className="bi bi-headset"></i> Need Further Assistance?
                </h2>
                <p className="mb-3">
                  If you have any questions regarding our account deletion process or data handling,
                  please contact our support team:
                </p>
                <p className="mb-1">
                  <strong>SourceOne Management Services</strong>
                </p>
                <p className="mb-0">
                  Email:{' '}
                  <a
                    href="mailto:info@sourceone.in"
                    style={{ color: 'var(--accent-color)', fontWeight: 600 }}
                  >
                    info@sourceone.in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
