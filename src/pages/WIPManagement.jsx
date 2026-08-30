import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, PackageCheck, ArrowRightLeft, Boxes, ClipboardList } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const starterTransfers = [
  {
    id: 1,
    date: '2026-08-30',
    batch: 'WIP-102',
    style: 'Classic Polo',
    fromLine: 'L-03',
    toLine: 'L-05',
    quantity: 230,
    reason: 'Process continuation',
    status: 'Approved',
  },
  {
    id: 2,
    date: '2026-08-30',
    batch: 'WIP-108',
    style: 'Cargo Denim',
    fromLine: 'L-01',
    toLine: 'L-07',
    quantity: 180,
    reason: 'Sewing balancing',
    status: 'In Progress',
  },
  {
    id: 3,
    date: '2026-08-30',
    batch: 'WIP-115',
    style: 'Soft Shell',
    fromLine: 'L-02',
    toLine: 'L-06',
    quantity: 140,
    reason: 'Bundle release',
    status: 'Approved',
  },
];

export function WIPManagement() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();
  const [transfers, setTransfers] = useState(starterTransfers);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().slice(0, 10),
    batch: '',
    style: '',
    fromLine: '',
    toLine: '',
    quantity: '',
    reason: '',
    checker: '',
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

    if (!formData.batch || !formData.style || !formData.fromLine || !formData.toLine) {
      return;
    }

    const newTransfer = {
      id: Date.now(),
      date: formData.date,
      batch: formData.batch,
      style: formData.style,
      fromLine: formData.fromLine,
      toLine: formData.toLine,
      quantity: Number(formData.quantity) || 0,
      reason: formData.reason || 'Standard transfer',
      status: 'In Progress',
    };

    setTransfers((prev) => [newTransfer, ...prev]);
    setFormData({
      date: new Date().toISOString().slice(0, 10),
      batch: '',
      style: '',
      fromLine: '',
      toLine: '',
      quantity: '',
      reason: '',
      checker: '',
    });
  };

  const summary = {
    totalQty: transfers.reduce((sum, item) => sum + item.quantity, 0),
    approved: transfers.filter((item) => item.status === 'Approved').length,
    inProgress: transfers.filter((item) => item.status === 'In Progress').length,
    totalBatches: transfers.length,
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
            <h1>WIP Management</h1>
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
            <span className="summary-icon"><Boxes size={20} /></span>
            <div>
              <small>Total WIP Qty</small>
              <strong>{summary.totalQty}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><PackageCheck size={20} /></span>
            <div>
              <small>Approved</small>
              <strong>{summary.approved}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><ArrowRightLeft size={20} /></span>
            <div>
              <small>In Progress</small>
              <strong>{summary.inProgress}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><ClipboardList size={20} /></span>
            <div>
              <small>Batches</small>
              <strong>{summary.totalBatches}</strong>
            </div>
          </div>
        </section>

        <LiveChart data={[42, 48, 52, 58, 66, 72, 68]} color="#ff8a00" label="WIP movement trend" />

        <section className="production-shell">
          <div className="production-panel">
            <div className="panel-header">
              <h2>Movement Register</h2>
            </div>

            <form className="entry-form" onSubmit={handleSubmit}>
              <div className="entry-grid">
                <label>
                  Date
                  <input type="date" name="date" value={formData.date} onChange={handleChange} />
                </label>
                <label>
                  Batch ID
                  <input type="text" name="batch" value={formData.batch} onChange={handleChange} placeholder="WIP-140" />
                </label>
                <label>
                  Style
                  <input type="text" name="style" value={formData.style} onChange={handleChange} placeholder="Style name" />
                </label>
                <label>
                  checker
                  <input type="text" name="checker" value={formData.checker} onChange={handleChange} placeholder="Supervisor / Checker" />
                </label>
                <label>
                  From Line
                  <input type="text" name="fromLine" value={formData.fromLine} onChange={handleChange} placeholder="L-03" />
                </label>
                <label>
                  To Line
                  <input type="text" name="toLine" value={formData.toLine} onChange={handleChange} placeholder="L-05" />
                </label>
                <label>
                  Quantity
                  <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="0" />
                </label>
                <label>
                  Reason
                  <input type="text" name="reason" value={formData.reason} onChange={handleChange} placeholder="Reason for move" />
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={() => setFormData({
                  date: new Date().toISOString().slice(0, 10),
                  batch: '',
                  style: '',
                  fromLine: '',
                  toLine: '',
                  quantity: '',
                  reason: '',
                  checker: '',
                })}>Clear</button>
                <button type="submit" className="primary-button">Save WIP Movement</button>
              </div>
            </form>
          </div>

          <div className="production-panel">
            <div className="panel-header">
              <h2>Transfer Log</h2>
            </div>
            <div className="production-table">
              <div className="table-header production-header">
                <span>Batch</span>
                <span>Style</span>
                <span>From</span>
                <span>To</span>
                <span>Qty</span>
              </div>
              {transfers.map((entry) => (
                <div key={entry.id} className="table-row production-row">
                  <span>{entry.batch}</span>
                  <span>{entry.style}</span>
                  <span>{entry.fromLine}</span>
                  <span>{entry.toLine}</span>
                  <span>{entry.quantity}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
