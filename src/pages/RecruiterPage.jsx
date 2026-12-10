import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { db, firebase } from '../firebase';

const INITIAL_FORM = {
  companyName: '',
  contactPersonName: '',
  contactPhone: '',
  contactEmail: '',
  contactProfile: '',
  orgSize: '',
  fillUrgency: '',
  hiringFrequency: '',
  jobAddress: '',
  callWindow: 'Everyday (Mon - Sun)',
  customCallText: '',
  skillsRequired: '',
  jobTimings: '',
  additionalInfo: '',
  jobTitle: '',
  jobType: '',
  jobLocation: '',
  noOfOpenings: '',
  candidateExp: 'Any (Freshers or Experienced)',
  minYearsExp: '6 Months - 1 Year',
  salaryMin: '',
  salaryMax: '',
  bonusOffer: 'No',
  bonusDetails: '',
};

const STEPS = [
  { num: 1, label: 'About Company' },
  { num: 2, label: 'Job Description' },
  { num: 3, label: 'Job Type' },
  { num: 4, label: 'Requirements' },
];

export default function RecruiterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState('');

  useEffect(() => {
    document.title = 'For Recruiters - Post a Job & Hire Workforce | Sourceone';
  }, []);

  const updateField = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const validateStep = (step) => {
    if (step === 1) {
      if (!formData.companyName.trim()) {
        alert('Please enter your Company Name.');
        return false;
      }
      if (!formData.contactPersonName.trim()) {
        alert('Please enter Contact Person Name.');
        return false;
      }
      const cleanPhone = formData.contactPhone.replace(/\D/g, '').slice(-10);
      if (cleanPhone.length !== 10) {
        alert('Please enter a valid 10-digit Phone Number.');
        return false;
      }
      if (!formData.contactEmail.trim() || !formData.contactEmail.includes('@')) {
        alert('Please enter a valid Official Email Address.');
        return false;
      }
      if (!formData.contactProfile) {
        alert('Please select your Designation / Role.');
        return false;
      }
      if (!formData.orgSize) {
        alert('Please select Organization Size.');
        return false;
      }
      if (!formData.fillUrgency) {
        alert('Please specify how soon you want to fill the position.');
        return false;
      }
      if (!formData.hiringFrequency) {
        alert('Please select how often you need to hire.');
        return false;
      }
      if (!formData.jobAddress.trim()) {
        alert('Please enter the Work Site Location / Address.');
        return false;
      }
      return true;
    }

    if (step === 2) {
      if (formData.callWindow === 'Custom Timings' && !formData.customCallText.trim()) {
        alert('Please enter your custom calling timings.');
        return false;
      }
      if (!formData.skillsRequired.trim()) {
        alert('Please enter Key Skills Required.');
        return false;
      }
      if (!formData.jobTimings) {
        alert('Please select Job Timings / Shifts.');
        return false;
      }
      return true;
    }

    if (step === 3) {
      if (!formData.jobTitle.trim()) {
        alert('Please enter Job Title / Role.');
        return false;
      }
      if (!formData.jobType) {
        alert('Please select Job Type.');
        return false;
      }
      if (!formData.jobLocation.trim()) {
        alert('Please enter Job Location / Area in Bangalore.');
        return false;
      }
      const openings = parseInt(formData.noOfOpenings, 10);
      if (!openings || openings < 1) {
        alert('Please enter a valid Number of Openings (at least 1).');
        return false;
      }
      return true;
    }

    return true;
  };

  const goToStep = (targetStep) => {
    if (targetStep > currentStep) {
      for (let s = currentStep; s < targetStep; s += 1) {
        if (!validateStep(s)) return;
      }
    }
    setCurrentStep(targetStep);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const salaryMin = parseInt(formData.salaryMin, 10);
    const salaryMax = parseInt(formData.salaryMax, 10);
    const isBonusYes = formData.bonusOffer === 'Yes';

    if (isNaN(salaryMin) || salaryMin < 1000) {
      alert('Please enter a valid Minimum Monthly In-Hand Salary.');
      return;
    }
    if (isNaN(salaryMax) || salaryMax < salaryMin) {
      alert('Maximum Salary must be equal to or greater than Minimum Salary.');
      return;
    }
    if (isBonusYes && !formData.bonusDetails.trim()) {
      alert('Please provide brief details of the bonus offered.');
      return;
    }

    const candidateExp =
      formData.candidateExp === 'Experienced Only'
        ? `${formData.candidateExp} (${formData.minYearsExp})`
        : formData.candidateExp;

    const callWindow =
      formData.callWindow === 'Custom Timings'
        ? `${formData.callWindow}: ${formData.customCallText.trim()}`
        : formData.callWindow;

    const cleanPhone = formData.contactPhone.replace(/\D/g, '').slice(-10);

    const payload = {
      companyName: formData.companyName.trim(),
      contactPersonName: formData.contactPersonName.trim(),
      contactPhone: cleanPhone,
      contactEmail: formData.contactEmail.trim(),
      contactProfile: formData.contactProfile,
      organizationSize: formData.orgSize,
      fillUrgency: formData.fillUrgency,
      hiringFrequency: formData.hiringFrequency,
      jobAddress: formData.jobAddress.trim(),
      candidateCallWindow: callWindow,
      skillsRequired: formData.skillsRequired.trim(),
      jobTimings: formData.jobTimings,
      additionalInfo: formData.additionalInfo.trim() || 'N/A',
      jobTitle: formData.jobTitle.trim(),
      jobType: formData.jobType,
      jobLocation: formData.jobLocation.trim(),
      numberOfOpenings: parseInt(formData.noOfOpenings, 10),
      candidateExperience: candidateExp,
      monthlySalaryMin: salaryMin,
      monthlySalaryMax: salaryMax,
      bonusOffered: isBonusYes ? `Yes (${formData.bonusDetails.trim()})` : 'No',
      status: 'new_lead',
      source: 'website_recruiter_portal',
      timestamp: firebase.database.ServerValue.TIMESTAMP,
    };

    if (!db) {
      alert('Submission service is not configured. Please contact us directly at info@sourceone.in.');
      return;
    }

    setSubmitting(true);
    try {
      const leadRef = db.ref('recruiter_leads').push();
      await leadRef.set(payload);

      const refId = 'SRC-' + Math.floor(100000 + Math.random() * 900000);
      setSubmittedRefId(refId);
    } catch (err) {
      console.error('Failed to submit recruiter requirement:', err);
      alert(
        'An error occurred while saving your requirement. Please check your connection or contact us directly at info@sourceone.in.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM);
    setSubmittedRefId('');
    setCurrentStep(1);
  };

  const progressWidth = ((currentStep - 1) / (STEPS.length - 1)) * 88;

  return (
    <>
      {/* Hero Section */}
      <section className="hero-recruiter dark-background">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <h1>Hire Verified Workforce</h1>
          <p>Post your staffing and manpower requirements in 4 simple steps.</p>
        </div>
      </section>

      {/* Main Wizard Section */}
      <section className="recruiter-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-9">
              <div className="wizard-card" data-aos="fade-up" data-aos-delay="150">
                {!submittedRefId ? (
                  <>
                    {/* Stepper Header */}
                    <div className="stepper-header" id="stepperHeader">
                      <div
                        className="stepper-progress-fill"
                        style={{ width: `${progressWidth}%` }}
                      ></div>
                      {STEPS.map((s) => {
                        const isCompleted = s.num < currentStep;
                        const isActive = s.num === currentStep;
                        return (
                          <div
                            key={s.num}
                            className={`step-node ${isActive ? 'active' : ''} ${
                              isCompleted ? 'completed' : ''
                            }`}
                          >
                            <div className="step-circle">
                              {isCompleted ? <i className="bi bi-check-lg"></i> : s.num}
                            </div>
                            <div className="step-label">{s.label}</div>
                          </div>
                        );
                      })}
                    </div>

                    <form id="recruiterForm" onSubmit={handleSubmit}>
                      {/* STEP 1 */}
                      {currentStep === 1 && (
                        <div className="form-step">
                          <div className="step-intro">
                            <h3>
                              <i className="bi bi-building"></i> Step 1: About Your Company
                            </h3>
                            <p>
                              Tell us about your organization and how soon you need candidates
                              deployed.
                            </p>
                          </div>

                          <div className="row g-3">
                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="companyName">
                                Company Name <span className="req-star">*</span>
                              </label>
                              <input
                                type="text"
                                id="companyName"
                                className="recruiter-control"
                                placeholder="E.g., Company Pvt Ltd"
                                value={formData.companyName}
                                onChange={updateField('companyName')}
                                required
                              />
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="contactPersonName">
                                Contact Person Name <span className="req-star">*</span>
                              </label>
                              <input
                                type="text"
                                id="contactPersonName"
                                className="recruiter-control"
                                placeholder="E.g., Full name"
                                value={formData.contactPersonName}
                                onChange={updateField('contactPersonName')}
                                required
                              />
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="contactPhone">
                                Phone Number <span className="req-star">*</span>
                              </label>
                              <input
                                type="tel"
                                id="contactPhone"
                                className="recruiter-control"
                                placeholder="10-digit mobile number"
                                value={formData.contactPhone}
                                onChange={updateField('contactPhone')}
                                required
                                pattern="[0-9]{10}"
                              />
                              <span className="field-hint">
                                We&apos;ll contact this number for requirement verification
                              </span>
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="contactEmail">
                                Official Email Address <span className="req-star">*</span>
                              </label>
                              <input
                                type="email"
                                id="contactEmail"
                                className="recruiter-control"
                                placeholder="E.g., hr@yourcompany.com"
                                value={formData.contactEmail}
                                onChange={updateField('contactEmail')}
                                required
                              />
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="contactProfile">
                                Contact Person Profile / Designation{' '}
                                <span className="req-star">*</span>
                              </label>
                              <select
                                id="contactProfile"
                                className="recruiter-control"
                                value={formData.contactProfile}
                                onChange={updateField('contactProfile')}
                                required
                              >
                                <option value="">-- Select Your Role --</option>
                                <option value="HR Manager">HR Manager / HR Head</option>
                                <option value="Talent Acquisition">
                                  Talent Acquisition Lead / Recruiter
                                </option>
                                <option value="Founder / Director">
                                  Founder / Managing Director
                                </option>
                                <option value="Operations Manager">
                                  Operations / Plant Manager
                                </option>
                                <option value="Warehouse Manager">Warehouse / Site Manager</option>
                                <option value="Admin / Facility Head">Admin / Facility Head</option>
                                <option value="Other">Other</option>
                              </select>
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="orgSize">
                                Size of Organization <span className="req-star">*</span>
                              </label>
                              <select
                                id="orgSize"
                                className="recruiter-control"
                                value={formData.orgSize}
                                onChange={updateField('orgSize')}
                                required
                              >
                                <option value="">-- Select Employee Count --</option>
                                <option value="1-10 Employees">
                                  1 - 10 Employees (Startup / Small)
                                </option>
                                <option value="11-50 Employees">11 - 50 Employees</option>
                                <option value="51-200 Employees">
                                  51 - 200 Employees (Mid-size)
                                </option>
                                <option value="201-500 Employees">
                                  201 - 500 Employees (Large)
                                </option>
                                <option value="500+ Employees">500+ Employees (Enterprise)</option>
                              </select>
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="fillUrgency">
                                How Soon Want to Fill the Position?{' '}
                                <span className="req-star">*</span>
                              </label>
                              <select
                                id="fillUrgency"
                                className="recruiter-control"
                                value={formData.fillUrgency}
                                onChange={updateField('fillUrgency')}
                                required
                              >
                                <option value="">-- Select Urgency --</option>
                                <option value="Immediately (Within 24-48 Hours)">
                                  Immediately (Within 24-48 Hours) - Urgent
                                </option>
                                <option value="Within 1 Week">Within 1 Week</option>
                                <option value="Within 2-4 Weeks">Within 2 - 4 Weeks</option>
                                <option value="Planning / Future Pipeline">
                                  Planning / Future Pipeline
                                </option>
                              </select>
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="hiringFrequency">
                                How Often Do You Need to Hire? <span className="req-star">*</span>
                              </label>
                              <select
                                id="hiringFrequency"
                                className="recruiter-control"
                                value={formData.hiringFrequency}
                                onChange={updateField('hiringFrequency')}
                                required
                              >
                                <option value="">-- Select Hiring Frequency --</option>
                                <option value="One-Time Requirement">One-Time Requirement</option>
                                <option value="Monthly / Regular Ongoing">
                                  Monthly / Regular Ongoing
                                </option>
                                <option value="Quarterly / Project Basis">
                                  Quarterly / Project Basis
                                </option>
                                <option value="Seasonal / Festival Surge">
                                  Seasonal / Festival Surge (Peak Volume)
                                </option>
                              </select>
                            </div>

                            <div className="col-12 form-group-wrap">
                              <label htmlFor="jobAddress">
                                Job Address / Work Site Location <span className="req-star">*</span>
                              </label>
                              <textarea
                                id="jobAddress"
                                className="recruiter-control"
                                rows="3"
                                placeholder="Enter full address of warehouse, office, plant, or facility site where personnel will work..."
                                value={formData.jobAddress}
                                onChange={updateField('jobAddress')}
                                required
                              ></textarea>
                              <span className="field-hint">
                                Helps us match nearby verified candidates living in that vicinity
                              </span>
                            </div>
                          </div>

                          <div className="wizard-footer">
                            <div></div>
                            <button
                              type="button"
                              className="btn-step-next"
                              onClick={() => goToStep(2)}
                            >
                              Next: Job Description <i className="bi bi-arrow-right"></i>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* STEP 2 */}
                      {currentStep === 2 && (
                        <div className="form-step">
                          <div className="step-intro">
                            <h3>
                              <i className="bi bi-file-earmark-text"></i> Step 2: Job Description
                            </h3>
                            <p>
                              Define candidate communication windows, necessary skills, shifts, and
                              special requirements.
                            </p>
                          </div>

                          <div className="row g-3">
                            <div className="col-12 form-group-wrap">
                              <label>
                                Candidate Can Call Me <span className="req-star">*</span>
                              </label>
                              <div className="pill-options-grid">
                                {[
                                  {
                                    id: 'callEveryday',
                                    val: 'Everyday (Mon - Sun)',
                                    icon: 'bi-calendar-check',
                                    text: 'Everyday (Mon - Sun)',
                                  },
                                  {
                                    id: 'callMonFri',
                                    val: 'Monday to Friday',
                                    icon: 'bi-briefcase',
                                    text: 'Monday to Friday',
                                  },
                                  {
                                    id: 'callMonSat',
                                    val: 'Monday to Saturday',
                                    icon: 'bi-calendar-week',
                                    text: 'Monday to Saturday',
                                  },
                                  {
                                    id: 'callCustom',
                                    val: 'Custom Timings',
                                    icon: 'bi-clock-history',
                                    text: 'Custom Window',
                                  },
                                ].map((opt) => (
                                  <div key={opt.id} className="pill-radio-card">
                                    <input
                                      type="radio"
                                      name="callWindow"
                                      id={opt.id}
                                      value={opt.val}
                                      checked={formData.callWindow === opt.val}
                                      onChange={updateField('callWindow')}
                                    />
                                    <label htmlFor={opt.id} className="pill-label">
                                      <i className={`bi ${opt.icon}`}></i>
                                      <span>{opt.text}</span>
                                    </label>
                                  </div>
                                ))}
                              </div>

                              {formData.callWindow === 'Custom Timings' && (
                                <div style={{ marginTop: '10px' }}>
                                  <input
                                    type="text"
                                    id="customCallText"
                                    className="recruiter-control"
                                    placeholder="E.g., Mon-Sat 10:00 AM to 6:00 PM only"
                                    value={formData.customCallText}
                                    onChange={updateField('customCallText')}
                                  />
                                </div>
                              )}
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="skillsRequired">
                                Key Skills Required <span className="req-star">*</span>
                              </label>
                              <input
                                type="text"
                                id="skillsRequired"
                                className="recruiter-control"
                                placeholder="E.g., Barcode scanning, Packing, Material Sorting, Basic Hindi/Kannada"
                                value={formData.skillsRequired}
                                onChange={updateField('skillsRequired')}
                                required
                              />
                              <span className="field-hint">Comma separated skills or duties</span>
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="jobTimings">
                                Job Timings / Shifts <span className="req-star">*</span>
                              </label>
                              <select
                                id="jobTimings"
                                className="recruiter-control"
                                value={formData.jobTimings}
                                onChange={updateField('jobTimings')}
                                required
                              >
                                <option value="">-- Select Shift Timings --</option>
                                <option value="General Day Shift (9:00 AM - 6:00 PM)">
                                  General Day Shift (9:00 AM - 6:00 PM)
                                </option>
                                <option value="Morning Shift (6:00 AM - 2:00 PM)">
                                  Morning Shift (6:00 AM - 2:00 PM)
                                </option>
                                <option value="Afternoon/Evening Shift (2:00 PM - 10:00 PM)">
                                  Afternoon/Evening Shift (2:00 PM - 10:00 PM)
                                </option>
                                <option value="Night Shift (10:00 PM - 6:00 AM)">
                                  Night Shift (10:00 PM - 6:00 AM)
                                </option>
                                <option value="Rotational 8-Hour Shifts">
                                  Rotational 8-Hour Shifts (3 Shifts)
                                </option>
                                <option value="12-Hour Security Guard Shift">
                                  12-Hour Security Guard Shift
                                </option>
                                <option value="Flexible Timings">Flexible / Project Timings</option>
                              </select>
                            </div>

                            <div className="col-12 form-group-wrap">
                              <label htmlFor="additionalInfo">
                                Additional Personal Details &amp; Role Info
                              </label>
                              <textarea
                                id="additionalInfo"
                                className="recruiter-control"
                                rows="4"
                                placeholder="Mention extra perks or requirements: E.g., Free transport provided, lunch facility, safety shoes mandatory, physical fitness criteria, etc."
                                value={formData.additionalInfo}
                                onChange={updateField('additionalInfo')}
                              ></textarea>
                            </div>
                          </div>

                          <div className="wizard-footer">
                            <button
                              type="button"
                              className="btn-step-prev"
                              onClick={() => goToStep(1)}
                            >
                              <i className="bi bi-arrow-left"></i> Back
                            </button>
                            <button
                              type="button"
                              className="btn-step-next"
                              onClick={() => goToStep(3)}
                            >
                              Next: Job Type <i className="bi bi-arrow-right"></i>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* STEP 3 */}
                      {currentStep === 3 && (
                        <div className="form-step">
                          <div className="step-intro">
                            <h3>
                              <i className="bi bi-briefcase"></i> Step 3: Job Type &amp; Openings
                            </h3>
                            <p>
                              Specify the job title, employment contract model, location, and total
                              vacancies.
                            </p>
                          </div>

                          <div className="row g-3">
                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="jobTitle">
                                Job Title / Role <span className="req-star">*</span>
                              </label>
                              <input
                                type="text"
                                id="jobTitle"
                                className="recruiter-control"
                                placeholder="E.g., Warehouse Associate, Security Guard, Housekeeper"
                                value={formData.jobTitle}
                                onChange={updateField('jobTitle')}
                                required
                              />
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="jobType">
                                Job Type <span className="req-star">*</span>
                              </label>
                              <select
                                id="jobType"
                                className="recruiter-control"
                                value={formData.jobType}
                                onChange={updateField('jobType')}
                                required
                              >
                                <option value="">-- Select Job Type --</option>
                                <option value="Full-Time">Full-Time (Direct / Permanent)</option>
                                <option value="Part-Time">Part-Time</option>
                                <option value="Contract Staffing">
                                  Contract Staffing (Monthly Third-Party Payroll)
                                </option>
                                <option value="Temporary / Daily Staffing">
                                  Temporary / Daily Staffing
                                </option>
                              </select>
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="jobLocation">
                                Job Location / Area in Bangalore <span className="req-star">*</span>
                              </label>
                              <input
                                type="text"
                                id="jobLocation"
                                className="recruiter-control"
                                placeholder="E.g., Whitefield, Electronic City, Peenya, Bommasandra"
                                value={formData.jobLocation}
                                onChange={updateField('jobLocation')}
                                required
                              />
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="noOfOpenings">
                                Number of Openings <span className="req-star">*</span>
                              </label>
                              <input
                                type="number"
                                id="noOfOpenings"
                                className="recruiter-control"
                                min="1"
                                placeholder="E.g., 5, 20, 50"
                                value={formData.noOfOpenings}
                                onChange={updateField('noOfOpenings')}
                                required
                              />
                              <span className="field-hint">Total candidate count required</span>
                            </div>
                          </div>

                          <div className="wizard-footer">
                            <button
                              type="button"
                              className="btn-step-prev"
                              onClick={() => goToStep(2)}
                            >
                              <i className="bi bi-arrow-left"></i> Back
                            </button>
                            <button
                              type="button"
                              className="btn-step-next"
                              onClick={() => goToStep(4)}
                            >
                              Next: Candidate Requirements <i className="bi bi-arrow-right"></i>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* STEP 4 */}
                      {currentStep === 4 && (
                        <div className="form-step">
                          <div className="step-intro">
                            <h3>
                              <i className="bi bi-cash-stack"></i> Step 4: Candidate Requirements
                              &amp; Salary
                            </h3>
                            <p>
                              Outline required experience levels, monthly in-hand compensation, and
                              bonus structures.
                            </p>
                          </div>

                          <div className="row g-3">
                            <div className="col-12 form-group-wrap">
                              <label>
                                Total Experience of Candidate <span className="req-star">*</span>
                              </label>
                              <div className="pill-options-grid">
                                {[
                                  {
                                    id: 'expAny',
                                    val: 'Any (Freshers or Experienced)',
                                    icon: 'bi-people',
                                    text: 'Any (Fresher or Experienced)',
                                  },
                                  {
                                    id: 'expFreshers',
                                    val: 'Freshers Only',
                                    icon: 'bi-mortarboard',
                                    text: 'Freshers Only',
                                  },
                                  {
                                    id: 'expExperienced',
                                    val: 'Experienced Only',
                                    icon: 'bi-award',
                                    text: 'Experienced Only',
                                  },
                                ].map((opt) => (
                                  <div key={opt.id} className="pill-radio-card">
                                    <input
                                      type="radio"
                                      name="candidateExp"
                                      id={opt.id}
                                      value={opt.val}
                                      checked={formData.candidateExp === opt.val}
                                      onChange={updateField('candidateExp')}
                                    />
                                    <label htmlFor={opt.id} className="pill-label">
                                      <i className={`bi ${opt.icon}`}></i>
                                      <span>{opt.text}</span>
                                    </label>
                                  </div>
                                ))}
                              </div>

                              {formData.candidateExp === 'Experienced Only' && (
                                <div style={{ marginTop: '14px' }}>
                                  <label
                                    htmlFor="minYearsExp"
                                    style={{
                                      fontSize: '13px',
                                      fontWeight: 600,
                                      color: '#e2e2e2',
                                    }}
                                  >
                                    Minimum Years of Experience
                                  </label>
                                  <select
                                    id="minYearsExp"
                                    className="recruiter-control"
                                    value={formData.minYearsExp}
                                    onChange={updateField('minYearsExp')}
                                  >
                                    <option value="6 Months - 1 Year">6 Months - 1 Year</option>
                                    <option value="1 - 2 Years">1 - 2 Years</option>
                                    <option value="2 - 5 Years">2 - 5 Years</option>
                                    <option value="5+ Years">5+ Years</option>
                                  </select>
                                </div>
                              )}
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="salaryMin">
                                Monthly In-Hand Salary (Min ₹) <span className="req-star">*</span>
                              </label>
                              <input
                                type="number"
                                id="salaryMin"
                                className="recruiter-control"
                                placeholder="E.g., 15000"
                                min="5000"
                                value={formData.salaryMin}
                                onChange={updateField('salaryMin')}
                                required
                              />
                              <span className="field-hint">Minimum net monthly take-home</span>
                            </div>

                            <div className="col-md-6 form-group-wrap">
                              <label htmlFor="salaryMax">
                                Monthly In-Hand Salary (Max ₹) <span className="req-star">*</span>
                              </label>
                              <input
                                type="number"
                                id="salaryMax"
                                className="recruiter-control"
                                placeholder="E.g., 22000"
                                min="5000"
                                value={formData.salaryMax}
                                onChange={updateField('salaryMax')}
                                required
                              />
                              <span className="field-hint">Maximum net monthly take-home</span>
                            </div>

                            <div className="col-12 form-group-wrap">
                              <label>
                                Do You Offer Bonus in Addition to Monthly Salary?{' '}
                                <span className="req-star">*</span>
                              </label>
                              <div
                                className="pill-options-grid"
                                style={{ gridTemplateColumns: 'repeat(2, 1fr)', maxWidth: '360px' }}
                              >
                                <div className="pill-radio-card">
                                  <input
                                    type="radio"
                                    name="bonusOffer"
                                    id="bonusYes"
                                    value="Yes"
                                    checked={formData.bonusOffer === 'Yes'}
                                    onChange={updateField('bonusOffer')}
                                  />
                                  <label htmlFor="bonusYes" className="pill-label">
                                    <i className="bi bi-check-circle"></i>
                                    <span>Yes, Bonus Offered</span>
                                  </label>
                                </div>
                                <div className="pill-radio-card">
                                  <input
                                    type="radio"
                                    name="bonusOffer"
                                    id="bonusNo"
                                    value="No"
                                    checked={formData.bonusOffer === 'No'}
                                    onChange={updateField('bonusOffer')}
                                  />
                                  <label htmlFor="bonusNo" className="pill-label">
                                    <i className="bi bi-x-circle"></i>
                                    <span>No Bonus</span>
                                  </label>
                                </div>
                              </div>

                              {formData.bonusOffer === 'Yes' && (
                                <div style={{ marginTop: '14px' }}>
                                  <label
                                    htmlFor="bonusDetails"
                                    style={{
                                      fontSize: '13px',
                                      fontWeight: 600,
                                      color: '#e2e2e2',
                                    }}
                                  >
                                    Bonus Details / Incentives
                                  </label>
                                  <input
                                    type="text"
                                    id="bonusDetails"
                                    className="recruiter-control"
                                    placeholder="E.g., ₹1,500 monthly attendance bonus + quarterly festival incentive"
                                    value={formData.bonusDetails}
                                    onChange={updateField('bonusDetails')}
                                  />
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="wizard-footer">
                            <button
                              type="button"
                              className="btn-step-prev"
                              onClick={() => goToStep(3)}
                            >
                              <i className="bi bi-arrow-left"></i> Back
                            </button>
                            <button
                              type="submit"
                              id="btnSubmitReq"
                              className="btn-submit-req"
                              disabled={submitting}
                            >
                              {submitting ? (
                                <>
                                  <span className="spinner-border spinner-border-sm me-2"></span>{' '}
                                  Submitting...
                                </>
                              ) : (
                                <>
                                  <i className="bi bi-send-fill"></i> Submit Requirement
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </form>
                  </>
                ) : (
                  <div className="submission-success-card">
                    <div className="success-icon-wrap">
                      <i className="bi bi-check2"></i>
                    </div>
                    <h3>Requirement Received!</h3>
                    <p>
                      Thank you for submitting your hiring requirement to{' '}
                      <strong>Sourceone Management Services</strong>. Our enterprise recruitment
                      team will review your specifications and connect with you within{' '}
                      <strong>2 hours</strong> with matched candidate profiles.
                    </p>
                    <div className="lead-ref-badge">
                      Reference ID: <strong>{submittedRefId}</strong>
                    </div>
                    <div>
                      <button
                        type="button"
                        className="btn-step-next"
                        onClick={resetForm}
                        style={{ margin: '0 auto', display: 'inline-flex' }}
                      >
                        <i className="bi bi-plus-circle me-1"></i> Post Another Requirement
                      </button>
                      <Link
                        to="/"
                        className="btn-step-prev ms-3"
                        style={{ textDecoration: 'none', display: 'inline-flex' }}
                      >
                        Back to Home
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Recruiter Trust Strip */}
              <div className="recruiter-trust-strip" data-aos="fade-up" data-aos-delay="200">
                <div className="row g-4">
                  <div className="col-md-4">
                    <div className="trust-stat-item">
                      <div className="trust-stat-icon">
                        <i className="bi bi-shield-check"></i>
                      </div>
                      <div className="trust-stat-info">
                        <h5>100% Police Verified</h5>
                        <p>Background-checked &amp; Aadhaar-verified candidates ready to deploy.</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="trust-stat-item">
                      <div className="trust-stat-icon">
                        <i className="bi bi-lightning-charge-fill"></i>
                      </div>
                      <div className="trust-stat-info">
                        <h5>24-48 Hr Deployment</h5>
                        <p>Rapid mobilization for urgent shifts and peak volume surges.</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="trust-stat-item">
                      <div className="trust-stat-icon">
                        <i className="bi bi-patch-check-fill"></i>
                      </div>
                      <div className="trust-stat-info">
                        <h5>Statutory Compliance</h5>
                        <p>Full PF, ESIC, labor law and minimum wage adherence guaranteed.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
