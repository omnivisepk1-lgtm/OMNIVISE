import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, Factory, Users, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import '../styles/Dashboard.css';

const onboardingSteps = [
  {
    title: 'Company Setup',
    description: 'Register the customer company and configure the legal entity.',
    icon: Building2,
  },
  {
    title: 'Factory Setup',
    description: 'Add factory branches, units, and production sites.',
    icon: Factory,
  },
  {
    title: 'User Access',
    description: 'Assign admin, department, and supervisor roles with permissions.',
    icon: Users,
  },
  {
    title: 'Approval & Launch',
    description: 'Review and activate the operational workspace for live use.',
    icon: ShieldCheck,
  },
];

const checklist = [
  'Company profile created with contact details',
  'Factory branches mapped and activated',
  'Department structure set up',
  'Role-based permissions assigned',
  'Dashboard access granted to admins',
  'Live onboarding checklist approved',
];

export function CompanyOnboarding() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    companyName: 'DEMO GARMENTS LTD',
    companyEmail: 'admin@demogarments.com',
    contactNumber: '+92-300-1234567',
    website: 'www.demogarments.com',
    factoryName: 'Demo Factory Lahore Unit 01',
    factoryCode: 'DG-LHR-01',
    country: 'Pakistan',
    timezone: 'PKT (UTC+5)',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="dashboard-container onboarding-page">
      <header className="dashboard-header">
        <div className="header-left">
          <button type="button" className="back-button" onClick={() => navigate('/owner-dashboard')}>
            <ArrowLeft size={18} /> Back
          </button>
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>Company Onboarding</h1>
            <p>Welcome portal for new garment business setup</p>
          </div>
        </div>
      </header>

      <main className="onboarding-main">
        <section className="onboarding-hero">
          <div className="hero-copy">
            <span className="eyebrow">New Business Setup</span>
            <h2>Launch a factory workspace with complete operational structure.</h2>
            <p>
              Create the company profile, assign the first factory, set user roles, and activate the
              production environment for live follow-up and reporting.
            </p>
            <div className="hero-badges">
              <span><Sparkles size={14} /> Multi-tenant</span>
              <span><CheckCircle2 size={14} /> Ready for live ops</span>
            </div>
          </div>
          <div className="hero-panel">
            <h3>Onboarding Progress</h3>
            <div className="progress-rail">
              <span style={{ width: '75%' }} />
            </div>
            <ul>
              <li><CheckCircle2 size={16} /> Company profile ready</li>
              <li><CheckCircle2 size={16} /> Factory hierarchy prepared</li>
              <li><CheckCircle2 size={16} /> Roles assigned</li>
            </ul>
          </div>
        </section>

        <section className="step-grid">
          {onboardingSteps.map(({ title, description, icon: Icon }) => (
            <div key={title} className="onboarding-step-card">
              <div className="step-icon"> <Icon size={22} /> </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </section>

        <section className="onboarding-content">
          <form className="onboarding-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <h3>Company & Factory Registration</h3>
              <span className="status-pill">Draft</span>
            </div>

            <div className="form-grid">
              <label>
                Company Name
                <input name="companyName" value={form.companyName} onChange={handleChange} />
              </label>
              <label>
                Company Email
                <input name="companyEmail" value={form.companyEmail} onChange={handleChange} />
              </label>
              <label>
                Contact Number
                <input name="contactNumber" value={form.contactNumber} onChange={handleChange} />
              </label>
              <label>
                Website
                <input name="website" value={form.website} onChange={handleChange} />
              </label>
              <label>
                Factory Name
                <input name="factoryName" value={form.factoryName} onChange={handleChange} />
              </label>
              <label>
                Factory Code
                <input name="factoryCode" value={form.factoryCode} onChange={handleChange} />
              </label>
              <label>
                Country
                <input name="country" value={form.country} onChange={handleChange} />
              </label>
              <label>
                Time Zone
                <input name="timezone" value={form.timezone} onChange={handleChange} />
              </label>
            </div>

            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => navigate('/owner-dashboard')}>
                Save Draft
              </button>
              <button type="submit" className="primary-button">
                Activate Company
              </button>
            </div>

            {submitted && (
              <div className="success-banner">
                <CheckCircle2 size={18} /> Company onboarding has been successfully prepared for activation.
              </div>
            )}
          </form>

          <aside className="checklist-panel">
            <h3>Activation Checklist</h3>
            <ul>
              {checklist.map((item) => (
                <li key={item}><CheckCircle2 size={16} /> {item}</li>
              ))}
            </ul>
          </aside>
        </section>
      </main>
    </div>
  );
}
