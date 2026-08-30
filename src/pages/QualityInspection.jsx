import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, ShieldCheck, AlertTriangle, ClipboardCheck, CheckCircle2 } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const starterInspections = [
  {
    id: 1,
    date: '2026-08-30',
    orderNo: 'OM-2048',
    style: 'Classic Polo',
    line: 'L-03',
    lot: 'LOT-19',
    inspected: 120,
    passed: 113,
    defects: 7,
    dhu: 5.8,
    status: 'Approved',
  },
  {
    id: 2,
    date: '2026-08-30',
    orderNo: 'OM-2051',
    style: 'Cargo Denim',
    line: 'L-05',
    lot: 'LOT-21',
    inspected: 150,
    passed: 138,
    defects: 12,
    dhu: 8.0,
    status: 'Hold',
  },
  {
    id: 3,
    date: '2026-08-30',
    orderNo: 'OM-2054',
    style: 'Soft Shell',
    line: 'L-02',
    lot: 'LOT-17',
    inspected: 100,
    passed: 96,
    defects: 4,
    dhu: 4.0,
    status: 'Approved',
  },
];

export function QualityInspection() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();
  const [inspections, setInspections] = useState(starterInspections);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().slice(0, 10),
    orderNo: '',
    style: '',
    line: '',
    lot: '',
    inspected: '',
    passed: '',
    defects: '',
    comments: '',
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

    if (!formData.orderNo || !formData.style || !formData.line) {
      return;
    }

    const inspected = Number(formData.inspected) || 0;
    const passed = Number(formData.passed) || 0;
    const defects = Number(formData.defects) || 0;
    const dhu = inspected ? Number(((defects / inspected) * 100).toFixed(1)) : 0;
    const status = defects <= 5 ? 'Approved' : defects <= 10 ? 'Review' : 'Hold';

    const newInspection = {
      id: Date.now(),
      date: formData.date,
      orderNo: formData.orderNo,
      style: formData.style,
      line: formData.line,
      lot: formData.lot || 'LOT-NEW',
      inspected,
      passed,
      defects,
      dhu,
      status,
    };

    setInspections((prev) => [newInspection, ...prev]);
    setFormData({
      date: new Date().toISOString().slice(0, 10),
      orderNo: '',
      style: '',
      line: '',
      lot: '',
      inspected: '',
      passed: '',
      defects: '',
      comments: '',
    });
  };

  const summary = {
    totalInspected: inspections.reduce((sum, item) => sum + item.inspected, 0),
    totalPassed: inspections.reduce((sum, item) => sum + item.passed, 0),
    avgDhu: inspections.length
      ? (inspections.reduce((sum, item) => sum + (item.dhu || 0), 0) / inspections.length).toFixed(1)
      : 0,
    approvalRate: inspections.length
      ? Math.round((inspections.filter((item) => item.status === 'Approved').length / inspections.length) * 100)
      : 0,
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
            <h1>Quality Inspection</h1>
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
            <span className="summary-icon"><ShieldCheck size={20} /></span>
            <div>
              <small>Inspected Units</small>
              <strong>{summary.totalInspected}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><CheckCircle2 size={20} /></span>
            <div>
              <small>Passed Units</small>
              <strong>{summary.totalPassed}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><ClipboardCheck size={20} /></span>
            <div>
              <small>Avg DHU</small>
              <strong>{summary.avgDhu}%</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><AlertTriangle size={20} /></span>
            <div>
              <small>Approval Rate</small>
              <strong>{summary.approvalRate}%</strong>
            </div>
          </div>
        </section>

        <LiveChart data={[76, 80, 78, 82, 88, 90, 94]} color="#2e7d32" label="Quality pass trend" />

        <section className="production-shell">
          <div className="production-panel">
            <div className="panel-header">
              <h2>Inspection Entry</h2>
            </div>

            <form className="entry-form" onSubmit={handleSubmit}>
              <div className="entry-grid">
                <label>
                  Date
                  <input type="date" name="date" value={formData.date} onChange={handleChange} />
                </label>
                <label>
                  Order Number
                  <input type="text" name="orderNo" value={formData.orderNo} onChange={handleChange} placeholder="OM-2063" />
                </label>
                <label>
                  Style
                  <input type="text" name="style" value={formData.style} onChange={handleChange} placeholder="Style name" />
                </label>
                <label>
                  Line
                  <input type="text" name="line" value={formData.line} onChange={handleChange} placeholder="L-04" />
                </label>
                <label>
                  Lot Number
                  <input type="text" name="lot" value={formData.lot} onChange={handleChange} placeholder="LOT-22" />
                </label>
                <label>
                  Inspected Qty
                  <input type="number" name="inspected" value={formData.inspected} onChange={handleChange} placeholder="0" />
                </label>
                <label>
                  Passed Qty
                  <input type="number" name="passed" value={formData.passed} onChange={handleChange} placeholder="0" />
                </label>
                <label>
                  Defect Qty
                  <input type="number" name="defects" value={formData.defects} onChange={handleChange} placeholder="0" />
                </label>
              </div>

              <label>
                Quality Comments
                <textarea
                  name="comments"
                  value={formData.comments}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe defects, root cause, or corrective actions"
                />
              </label>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() =>
                    setFormData({
                      date: new Date().toISOString().slice(0, 10),
                      orderNo: '',
                      style: '',
                      line: '',
                      lot: '',
                      inspected: '',
                      passed: '',
                      defects: '',
                      comments: '',
                    })
                  }
                >
                  Clear
                </button>
                <button type="submit" className="primary-button">Submit Inspection</button>
              </div>
            </form>
          </div>

          <div className="production-panel">
            <div className="panel-header">
              <h2>Inspection Log</h2>
            </div>
            <div className="production-table">
              <div className="table-header production-header">
                <span>Order</span>
                <span>Style</span>
                <span>Lot</span>
                <span>Defects</span>
                <span>Status</span>
              </div>
              {inspections.map((entry) => (
                <div key={entry.id} className="table-row production-row">
                  <span>{entry.orderNo}</span>
                  <span>{entry.style}</span>
                  <span>{entry.lot}</span>
                  <span>{entry.defects}</span>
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
