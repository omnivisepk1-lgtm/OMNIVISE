import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, PackageOpen, CheckCheck, ScanLine, FileText } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const starterBundles = [
  {
    id: 1,
    date: '2026-08-30',
    bundleNo: 'BND-201',
    style: 'Classic Polo',
    line: 'L-03',
    qty: 48,
    nextProcess: 'Finishing',
    status: 'Released',
  },
  {
    id: 2,
    date: '2026-08-30',
    bundleNo: 'BND-204',
    style: 'Cargo Denim',
    line: 'L-05',
    qty: 52,
    nextProcess: 'Washing',
    status: 'Pending',
  },
  {
    id: 3,
    date: '2026-08-30',
    bundleNo: 'BND-208',
    style: 'Soft Shell',
    line: 'L-02',
    qty: 35,
    nextProcess: 'Packing',
    status: 'Released',
  },
];

export function BundleRelease() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();
  const [bundles, setBundles] = useState(starterBundles);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().slice(0, 10),
    bundleNo: '',
    style: '',
    line: '',
    qty: '',
    nextProcess: 'Finishing',
    remarks: '',
  });

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.bundleNo || !formData.style || !formData.line) {
      return;
    }

    const newBundle = {
      id: Date.now(),
      date: formData.date,
      bundleNo: formData.bundleNo,
      style: formData.style,
      line: formData.line,
      qty: Number(formData.qty) || 0,
      nextProcess: formData.nextProcess,
      status: 'Released',
    };

    setBundles((prev) => [newBundle, ...prev]);
    setFormData({
      date: new Date().toISOString().slice(0, 10),
      bundleNo: '',
      style: '',
      line: '',
      qty: '',
      nextProcess: 'Finishing',
      remarks: '',
    });
  };

  const summary = {
    totalReleased: bundles.filter((item) => item.status === 'Released').length,
    pending: bundles.filter((item) => item.status === 'Pending').length,
    totalQty: bundles.reduce((sum, item) => sum + item.qty, 0),
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/department-dashboard')}>
            <ArrowLeft size={20} /> Back
          </button>
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>Bundle Release</h1>
            <p>{company?.companyName} | {factory?.factoryName}</p>
          </div>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">{user?.employeeName}</span>
            <span className="user-role">{user?.designation}</span>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="page-topbar">
          <div className="summary-card accent">
            <span className="summary-icon"><PackageOpen size={20} /></span>
            <div>
              <small>Released</small>
              <strong>{summary.totalReleased}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><CheckCheck size={20} /></span>
            <div>
              <small>Pending</small>
              <strong>{summary.pending}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><ScanLine size={20} /></span>
            <div>
              <small>Total Qty</small>
              <strong>{summary.totalQty}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><FileText size={20} /></span>
            <div>
              <small>Process Flow</small>
              <strong>4 Steps</strong>
            </div>
          </div>
        </section>

        <LiveChart data={[28, 40, 38, 56, 66, 74, 82]} color="#0ea5e9" label="Bundle release trend" />

        <section className="production-shell">
          <div className="production-panel">
            <div className="panel-header">
              <h2>Release Bundle</h2>
            </div>

            <form className="entry-form" onSubmit={handleSubmit}>
              <div className="entry-grid">
                <label>
                  Date
                  <input type="date" name="date" value={formData.date} onChange={handleChange} />
                </label>
                <label>
                  Bundle Number
                  <input type="text" name="bundleNo" value={formData.bundleNo} onChange={handleChange} placeholder="BND-213" />
                </label>
                <label>
                  Style
                  <input type="text" name="style" value={formData.style} onChange={handleChange} placeholder="Style name" />
                </label>
                <label>
                  Line
                  <input type="text" name="line" value={formData.line} onChange={handleChange} placeholder="L-03" />
                </label>
                <label>
                  Quantity
                  <input type="number" name="qty" value={formData.qty} onChange={handleChange} placeholder="0" />
                </label>
                <label>
                  Next Process
                  <select name="nextProcess" value={formData.nextProcess} onChange={handleChange}>
                    <option>Finishing</option>
                    <option>Washing</option>
                    <option>Packing</option>
                    <option>Warehouse</option>
                  </select>
                </label>
              </div>

              <label>
                Remarks
                <textarea
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe release notes, QC condition, or dispatch notes"
                />
              </label>

              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={() => setFormData({
                  date: new Date().toISOString().slice(0, 10),
                  bundleNo: '',
                  style: '',
                  line: '',
                  qty: '',
                  nextProcess: 'Finishing',
                  remarks: '',
                })}>Clear</button>
                <button type="submit" className="primary-button">Release Bundle</button>
              </div>
            </form>
          </div>

          <div className="production-panel">
            <div className="panel-header">
              <h2>Bundle Log</h2>
            </div>
            <div className="production-table">
              <div className="table-header production-header">
                <span>Bundle</span>
                <span>Style</span>
                <span>Line</span>
                <span>Qty</span>
                <span>Status</span>
              </div>
              {bundles.map((entry) => (
                <div key={entry.id} className="table-row production-row">
                  <span>{entry.bundleNo}</span>
                  <span>{entry.style}</span>
                  <span>{entry.line}</span>
                  <span>{entry.qty}</span>
                  <span>{entry.status}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
