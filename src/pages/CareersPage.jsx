import React, { useEffect, useMemo, useState } from 'react';
import { db, firebase } from '../firebase';
import { PLAY_STORE_APP_URL } from '../assetsMap';

function parseLocations(locStr) {
  if (!locStr) return [];
  return String(locStr)
    .split(/[,/|;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function getPositionKey(pos) {
  if (!pos) return '';
  return String(pos).trim().toLowerCase().replace(/&/g, 'and').replace(/\s+/g, ' ');
}

function getJobTypeMeta(rawType = '') {
  const trimmed = rawType.trim();
  const typeVal = trimmed.toLowerCase();
  const isBoth = typeVal === 'both' || (typeVal.includes('full') && typeVal.includes('part'));

  if (isBoth) {
    return { badgeClass: 'both', displayType: 'Full-Time & Part-Time', isBoth: true };
  }
  if (typeVal.includes('full')) {
    return { badgeClass: 'full-time', displayType: 'Full-Time', isBoth: false };
  }
  if (typeVal.includes('part')) {
    return { badgeClass: 'part-time', displayType: 'Part-Time', isBoth: false };
  }
  if (typeVal.includes('contract')) {
    return { badgeClass: 'contract', displayType: 'Contract', isBoth: false };
  }
  return { badgeClass: 'default', displayType: trimmed || 'Full-Time', isBoth: false };
}

export default function CareersPage() {
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedType, setSelectedType] = useState('');

  // Modals
  const [detailsJob, setDetailsJob] = useState(null);
  const [applyJob, setApplyJob] = useState(null);

  // Apply Form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantGender, setApplicantGender] = useState('');
  const [applicantLocation, setApplicantLocation] = useState('');
  const [modalJobType, setModalJobType] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Careers | Sourceone - One Source Solution';
  }, []);

  useEffect(() => {
    if (!db) {
      setLoadError('Job listings service is not configured. Please set environment variables.');
      setLoading(false);
      return undefined;
    }

    const jobsRef = db.ref('jobs');
    const onValue = jobsRef.on(
      'value',
      (snapshot) => {
        const rawJobs = [];
        if (snapshot.exists()) {
          snapshot.forEach((childSnapshot) => {
            rawJobs.push({ id: childSnapshot.key, ...childSnapshot.val() });
          });
        }

        const groups = new Map();
        rawJobs.forEach((job) => {
          if (job.isActive === false || job.status === 'inactive') return;

          const posName = (job.position || '').trim();
          if (!posName) return;
          if (/picker|packer/i.test(posName)) return;

          const posKey = getPositionKey(posName);
          const locList =
            Array.isArray(job.locations) && job.locations.length > 0
              ? job.locations
              : parseLocations(job.location);

          if (!groups.has(posKey)) {
            groups.set(posKey, {
              id: job.id,
              allIds: [job.id],
              position: posName,
              locationsMap: new Map(),
              jobTypes: new Set(),
              requirements: job.requirements || '',
              createdAt: job.createdAt || 0,
            });
          }

          const group = groups.get(posKey);
          group.allIds.push(job.id);

          locList.forEach((loc) => {
            const lowerLoc = loc.toLowerCase();
            if (!group.locationsMap.has(lowerLoc)) {
              group.locationsMap.set(lowerLoc, loc);
            }
          });

          if (job.jobType) {
            group.jobTypes.add(String(job.jobType).trim());
          }

          if ((job.requirements || '').length > (group.requirements || '').length) {
            group.requirements = job.requirements;
          }

          if ((job.createdAt || 0) > group.createdAt) {
            group.createdAt = job.createdAt || 0;
            group.position = posName;
          }
        });

        const consolidated = [];
        groups.forEach((group) => {
          const locations = Array.from(group.locationsMap.values());
          const typesArr = Array.from(group.jobTypes);
          const hasFull = typesArr.some((t) => t.toLowerCase().includes('full'));
          const hasPart = typesArr.some((t) => t.toLowerCase().includes('part'));
          const hasBoth = typesArr.some((t) => t.toLowerCase() === 'both');

          let consolidatedJobType = 'Full-Time';
          if (hasBoth || (hasFull && hasPart)) consolidatedJobType = 'both';
          else if (hasPart) consolidatedJobType = 'Part-Time';
          else if (hasFull) consolidatedJobType = 'Full-Time';
          else if (typesArr.length > 0) consolidatedJobType = typesArr[0];

          consolidated.push({
            id: group.id,
            allIds: group.allIds,
            position: group.position,
            locations: locations.length > 0 ? locations : ['Bangalore'],
            location: locations.length > 0 ? locations.join(', ') : 'Bangalore',
            jobType: consolidatedJobType,
            requirements: group.requirements,
            createdAt: group.createdAt,
          });
        });

        consolidated.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setAllJobs(consolidated);
        setLoading(false);
        setLoadError('');
      },
      (error) => {
        console.error('Error loading jobs from Firebase:', error);
        setLoadError('Failed to load job listings. Please check your internet connection.');
        setLoading(false);
      }
    );

    return () => {
      jobsRef.off('value', onValue);
    };
  }, []);

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (detailsJob || applyJob) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [detailsJob, applyJob]);

  const uniqueLocations = useMemo(() => {
    const set = new Set();
    allJobs.forEach((job) => {
      (job.locations || []).forEach((loc) => {
        if (loc && loc.trim()) set.add(loc.trim());
      });
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [allJobs]);

  const filteredJobs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const selLoc = selectedLocation.trim().toLowerCase();
    const selType = selectedType.trim().toLowerCase();

    return allJobs.filter((job) => {
      const position = (job.position || '').toLowerCase();
      const requirements = (job.requirements || '').toLowerCase();
      const jobType = (job.jobType || '').toLowerCase();
      const locations = (job.locations || []).map((l) => l.toLowerCase());
      const locationStr = (job.location || '').toLowerCase();

      const matchesSearch =
        !q ||
        position.includes(q) ||
        locationStr.includes(q) ||
        locations.some((l) => l.includes(q)) ||
        requirements.includes(q);

      const matchesLocation =
        !selLoc || locations.includes(selLoc) || locationStr.includes(selLoc);

      let matchesType = true;
      if (selType === 'full') matchesType = jobType.includes('full') || jobType === 'both';
      else if (selType === 'part') matchesType = jobType.includes('part') || jobType === 'both';
      else if (selType === 'both')
        matchesType = jobType === 'both' || (jobType.includes('full') && jobType.includes('part'));

      return matchesSearch && matchesLocation && matchesType;
    });
  }, [allJobs, searchTerm, selectedLocation, selectedType]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedLocation('');
    setSelectedType('');
  };

  const openApply = (job) => {
    const locs = job.locations && job.locations.length ? job.locations : ['Bangalore'];
    const activeLoc = selectedLocation.trim().toLowerCase();
    const matchedLoc = locs.find((l) => l.toLowerCase() === activeLoc);

    setDetailsJob(null);
    setApplyJob(job);
    setApplicantName('');
    setApplicantPhone('');
    setApplicantGender('');
    setApplicantLocation(locs.length > 1 ? matchedLoc || '' : locs[0] || '');

    const { isBoth } = getJobTypeMeta(job.jobType);
    setModalJobType(isBoth ? '' : job.jobType || 'Full-Time');
  };

  const closeApply = () => {
    setApplyJob(null);
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!applyJob) return;

    const name = applicantName.trim();
    const rawPhone = applicantPhone.trim();
    const gender = applicantGender;
    const position = applyJob.position;
    const location = applicantLocation.trim();
    const jobType = modalJobType.trim();

    if (!location) {
      alert('Please select your preferred location.');
      return;
    }
    if (!jobType) {
      alert('Please select a Job Type (Full-Time or Part-Time).');
      return;
    }
    if (!name || !rawPhone || !gender) {
      alert('Please fill all required fields.');
      return;
    }

    const phoneKey = rawPhone.replace(/\D/g, '').slice(-10);
    if (phoneKey.length !== 10) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!db) {
      alert('Application service is not configured. Please contact info@sourceone.in.');
      return;
    }

    setSubmitting(true);
    try {
      const userRef = db.ref('applications/' + phoneKey);
      const snapshot = await userRef.once('value');

      if (snapshot.exists()) {
        alert('You already submitted your application. Please wait for our team to contact you.');
      } else {
        await userRef.set({
          name,
          location,
          job: jobType,
          phoneNumber: phoneKey,
          gender,
          position,
          status: 'yet',
          timestamp: firebase.database.ServerValue.TIMESTAMP,
        });

        const isPickerPacker = /picker|packer/i.test(position || '');
        if (isPickerPacker) {
          alert(
            'Application submitted successfully! Our team will contact you soon.\n\nTip: You can also download the SourceOne Picker & Packer App from Google Play Store for faster onboarding!'
          );
        } else {
          alert('Application submitted successfully! Our team will contact you soon.');
        }
        closeApply();
      }
    } catch (err) {
      console.error('Submission failed:', err);
      alert('An error occurred during submission. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const detailsMeta = detailsJob ? getJobTypeMeta(detailsJob.jobType) : null;
  const applyMeta = applyJob ? getJobTypeMeta(applyJob.jobType) : null;

  return (
    <>
      {/* Hero Section */}
      <section id="hero-jobs" className="hero-jobs dark-background">
        <div className="container text-center" data-aos="fade-up" data-aos-delay="100">
          <h1>Careers &amp; Openings</h1>
          <p>
            Explore dynamic and rewarding job openings across Bangalore. Find your fit and apply in
            less than a minute.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="search-filter-section">
        <div className="container" data-aos="fade-up" data-aos-delay="150">
          <div className="filter-card">
            <div className="row g-2 g-md-3 align-items-center">
              <div className="col-12 col-md-6 col-lg-4">
                <div style={{ position: 'relative' }}>
                  <i
                    className="bi bi-search"
                    style={{
                      position: 'absolute',
                      left: '14px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--accent-color)',
                      fontSize: '14px',
                    }}
                  ></i>
                  <input
                    type="text"
                    id="searchInput"
                    className="filter-control"
                    style={{ paddingLeft: '38px' }}
                    placeholder="Search position or keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-6 col-md-6 col-lg-3">
                <select
                  id="locationFilter"
                  className="filter-control"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  <option value="">All Locations</option>
                  {uniqueLocations.map((loc) => (
                    <option key={loc} value={loc.toLowerCase()}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-6 col-md-6 col-lg-3">
                <select
                  id="jobTypeFilter"
                  className="filter-control"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="">All Job Types</option>
                  <option value="full">Full-Time</option>
                  <option value="part">Part-Time</option>
                  <option value="both">Both (Full &amp; Part Time)</option>
                </select>
              </div>
              <div className="col-12 col-md-6 col-lg-2">
                <button
                  type="button"
                  id="resetFiltersBtn"
                  className="btn-filter-reset"
                  onClick={resetFilters}
                >
                  <i className="bi bi-arrow-counterclockwise"></i> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs Container */}
      <section className="jobs-section">
        <div className="container">
          {/* Picker & Packer Mobile App Banner */}
          <div className="picker-app-banner" data-aos="fade-up">
            <div className="row align-items-center g-3">
              <div className="col-lg-8 col-md-7">
                <div className="d-flex align-items-center gap-3">
                  <div className="app-banner-icon">
                    <i className="bi bi-google-play"></i>
                  </div>
                  <div>
                    <span className="app-banner-tag">
                      <i className="bi bi-check-circle-fill me-1"></i> Official Mobile App
                    </span>
                    <h4 className="app-banner-title">Applying for Picker &amp; Packer Roles?</h4>
                    <p className="app-banner-desc">
                      Download the official <strong>SourceOne App</strong> on Google Play Store for
                      instant verification, digital onboarding, and shift tracking.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-5 text-md-end text-start">
                <a
                  href={PLAY_STORE_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-playstore-large"
                >
                  <i className="bi bi-google-play play-icon"></i>
                  <div className="btn-text-wrap">
                    <span className="btn-subtext">GET IT ON</span>
                    <span className="btn-maintext">Google Play</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {loading ? (
            <div id="loadingSpinner" className="spinner-container">
              <div className="premium-spinner"></div>
              <p style={{ color: 'var(--default-color)', fontWeight: 500 }}>
                Loading open positions...
              </p>
            </div>
          ) : loadError ? (
            <div className="spinner-container">
              <i
                className="bi bi-exclamation-triangle"
                style={{ fontSize: '32px', color: 'var(--accent-color)', marginBottom: '8px' }}
              ></i>
              <p className="text-danger" style={{ fontWeight: 500 }}>
                {loadError}
              </p>
            </div>
          ) : (
            <>
              {filteredJobs.length > 0 && (
                <div id="jobsCountBar" className="jobs-count-bar">
                  <div>
                    Showing <strong id="jobsCountNum">{filteredJobs.length}</strong> open
                    position(s)
                  </div>
                </div>
              )}

              {filteredJobs.length === 0 ? (
                <div id="emptyState" style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <i
                    className="bi bi-briefcase"
                    style={{
                      fontSize: '48px',
                      color: 'var(--accent-color)',
                      marginBottom: '16px',
                      display: 'inline-block',
                    }}
                  ></i>
                  <h3 style={{ fontWeight: 700, marginBottom: '8px' }}>No Openings Found</h3>
                  <p
                    style={{
                      color: 'var(--default-color)',
                      maxWidth: '500px',
                      margin: '0 auto 20px',
                    }}
                  >
                    There are no current openings matching your search criteria. Try modifying your
                    filters or check back later.
                  </p>
                  <button
                    type="button"
                    className="btn-modal-cancel"
                    onClick={resetFilters}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <i className="bi bi-arrow-counterclockwise"></i> Clear Filters
                  </button>
                </div>
              ) : (
                <div id="jobsList" className="jobs-grid">
                  {filteredJobs.map((job) => {
                    const { badgeClass, displayType } = getJobTypeMeta(job.jobType);
                    const hasMultipleLocations = job.locations && job.locations.length > 1;
                    return (
                      <div key={job.id} className="job-card">
                        <div>
                          <div className="d-flex align-items-center flex-wrap gap-2 mb-2">
                            <span className={`job-badge ${badgeClass}`}>{displayType}</span>
                            {hasMultipleLocations && (
                              <span className="job-badge location-count-badge">
                                <i className="bi bi-geo-alt-fill me-1"></i>
                                {job.locations.length} Locations
                              </span>
                            )}
                          </div>
                          <h4 className="job-card-title">{job.position || 'N/A'}</h4>
                          <div className="job-card-meta">
                            <span title={job.location || 'N/A'}>
                              <i className="bi bi-geo-alt"></i> {job.location || 'N/A'}
                            </span>
                            <span>
                              <i className="bi bi-clock"></i> {displayType}
                            </span>
                          </div>
                          <p className="job-card-req">{job.requirements || ''}</p>
                        </div>
                        <div className="job-card-actions">
                          <button
                            type="button"
                            className="btn-details"
                            onClick={() => setDetailsJob(job)}
                          >
                            <i className="bi bi-info-circle"></i> Details
                          </button>
                          <button
                            type="button"
                            className="btn-apply-now"
                            onClick={() => openApply(job)}
                          >
                            Apply Now <i className="bi bi-arrow-right"></i>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Job Details Modal Overlay */}
      <div id="detailsModal" className={`apply-modal ${detailsJob ? 'active' : ''}`}>
        <div className="apply-modal-backdrop" onClick={() => setDetailsJob(null)}></div>
        {detailsJob && detailsMeta && (
          <div className="apply-modal-dialog">
            <div className="apply-modal-header">
              <h3 className="apply-modal-title">{detailsJob.position || 'Position Details'}</h3>
              <button
                type="button"
                className="apply-modal-close"
                onClick={() => setDetailsJob(null)}
              >
                &times;
              </button>
            </div>
            <div className="apply-modal-body">
              <div className="details-badges">
                <span className={`job-badge ${detailsMeta.badgeClass} mb-0`}>
                  {detailsMeta.displayType}
                </span>
                {detailsJob.locations.length > 1 && (
                  <span className="job-badge location-count-badge mb-0">
                    <i className="bi bi-geo-alt-fill me-1"></i>
                    {detailsJob.locations.length} Locations
                  </span>
                )}
              </div>

              <span className="details-section-label">Available Locations</span>
              <div className="details-location-list">
                {detailsJob.locations.map((loc) => (
                  <span key={loc} className="details-location-pill">
                    <i className="bi bi-geo-alt-fill"></i> {loc}
                  </span>
                ))}
              </div>

              <span className="details-section-label">Requirements &amp; Responsibilities</span>
              <div className="details-req-box">
                {detailsJob.requirements && detailsJob.requirements.trim()
                  ? detailsJob.requirements.trim()
                  : 'No additional requirements specified. Click Apply Now to submit your details.'}
              </div>
            </div>
            <div className="apply-modal-footer">
              <button
                type="button"
                className="btn-modal-cancel"
                onClick={() => setDetailsJob(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn-modal-submit"
                onClick={() => openApply(detailsJob)}
              >
                Apply Now <i className="bi bi-arrow-right ms-1"></i>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Apply Modal Overlay */}
      <div id="applyModal" className={`apply-modal ${applyJob ? 'active' : ''}`}>
        <div className="apply-modal-backdrop" onClick={closeApply}></div>
        {applyJob && applyMeta && (
          <div className="apply-modal-dialog">
            <div className="apply-modal-header">
              <h3 className="apply-modal-title">Apply for Position</h3>
              <button type="button" className="apply-modal-close" onClick={closeApply}>
                &times;
              </button>
            </div>
            <form id="applyForm" onSubmit={handleApplySubmit}>
              <div className="apply-modal-body">
                <div className="row">
                  <div className="col-md-6 form-group">
                    <label htmlFor="modalPosition">Position Applying For</label>
                    <input
                      type="text"
                      id="modalPosition"
                      className="filter-control readonly-field"
                      value={applyJob.position || ''}
                      readOnly
                      required
                    />
                  </div>
                  <div className="col-md-6 form-group">
                    <label htmlFor={applyMeta.isBoth ? 'modalJobTypeSelect' : 'modalJobType'}>
                      Job Type{' '}
                      {applyMeta.isBoth && (
                        <span style={{ color: 'var(--accent-color)' }}>*</span>
                      )}
                    </label>
                    {applyMeta.isBoth ? (
                      <>
                        <select
                          id="modalJobTypeSelect"
                          className="filter-control"
                          value={modalJobType}
                          onChange={(e) => setModalJobType(e.target.value)}
                          required
                        >
                          <option value="">-- Select Option --</option>
                          <option value="Full-Time">Full-Time</option>
                          <option value="Part-Time">Part-Time</option>
                        </select>
                        <small
                          style={{
                            display: 'block',
                            color: '#9da3af',
                            fontSize: '11px',
                            marginTop: '5px',
                          }}
                        >
                          This position offers both options. Please choose one.
                        </small>
                      </>
                    ) : (
                      <input
                        type="text"
                        id="modalJobType"
                        className="filter-control readonly-field"
                        value={modalJobType}
                        readOnly
                        required
                      />
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="applicantName">Full Name (As Per Aadhaar)</label>
                  <input
                    type="text"
                    id="applicantName"
                    className="filter-control"
                    placeholder="Enter your full name"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="applicantPhone">Phone Number</label>
                  <input
                    type="tel"
                    id="applicantPhone"
                    className="filter-control"
                    placeholder="10-digit mobile number"
                    value={applicantPhone}
                    onChange={(e) => setApplicantPhone(e.target.value)}
                    required
                    pattern="[0-9]{10}"
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 form-group">
                    <label htmlFor="applicantGender">Gender</label>
                    <select
                      id="applicantGender"
                      className="filter-control"
                      value={applicantGender}
                      onChange={(e) => setApplicantGender(e.target.value)}
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Others</option>
                    </select>
                  </div>
                  <div className="col-md-6 form-group">
                    <label
                      htmlFor={
                        applyJob.locations.length > 1
                          ? 'applicantLocationSelect'
                          : 'applicantLocation'
                      }
                    >
                      Preferred Location{' '}
                      {applyJob.locations.length > 1 && (
                        <span style={{ color: 'var(--accent-color)' }}>*</span>
                      )}
                    </label>
                    {applyJob.locations.length > 1 ? (
                      <>
                        <select
                          id="applicantLocationSelect"
                          className="filter-control"
                          value={applicantLocation}
                          onChange={(e) => setApplicantLocation(e.target.value)}
                          required
                        >
                          <option value="">-- Select Preferred Location --</option>
                          {applyJob.locations.map((loc) => (
                            <option key={loc} value={loc}>
                              {loc}
                            </option>
                          ))}
                        </select>
                        <small
                          style={{
                            display: 'block',
                            color: '#9da3af',
                            fontSize: '11px',
                            marginTop: '5px',
                          }}
                        >
                          This position is available at multiple locations. Please choose your
                          preferred one.
                        </small>
                      </>
                    ) : (
                      <input
                        type="text"
                        id="applicantLocation"
                        className="filter-control readonly-field"
                        value={applicantLocation}
                        readOnly
                        required
                      />
                    )}
                  </div>
                </div>
              </div>
              <div className="apply-modal-footer">
                <button type="button" className="btn-modal-cancel" onClick={closeApply}>
                  Cancel
                </button>
                <button
                  type="submit"
                  id="submitBtn"
                  className="btn-modal-submit"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </>
  );
}
