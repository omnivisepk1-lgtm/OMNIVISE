import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, CheckCheck, Clock3, AlertCircle, FileCheck2 } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const starterApprovals = [
  {
    id: 1,
    date: '2026-08-30',
    requestId: 'APR-118',
    title: 'Bundle release approval',
    department: 'Production',
    requester: 'Line Supervisor',
    status: 'Pending',
    priority: 'High',
  },
  {
    id: 2,
    date: '2026-08-30',
    requestId: 'APR-121',
    title: 'WIP transfer verification',
    department: 'WIP',
    requester: 'WIP Checker',
    status: 'Approved',
    priority: 'Medium',
  },
  {
    id: 3,
    date: '2026-08-30',
    requestId: 'APR-123',
    title: 'Quality hold clearance',
    department: 'Quality',
    requester: 'QA Manager',
    status: 'Review',
    priority: 'Critical',
  },
];

export function ApprovalWorkflow() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();
  const [requests, setRequests] = useState(starterApprovals);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().slice(0, 10),
    requestId: '',
    title: '',
    department: 'Production',
    requester: '',
    priority: 'Medium',
    status: 'Pending',
    notes: '',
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

    if (!formData.requestId || !formData.title || !formData.requester) {
      return;
    }

    const newRequest = {
      id: Date.now(),
      date: formData.date,
      requestId: formData.requestId,
      title: formData.title,
      department: formData.department,
      requester: formData.requester,
      status: formData.status,
      priority: formData.priority,
    };

    setRequests((prev) => [newRequest, ...prev]);
    setFormData({
      date: new Date().toISOString().slice(0, 10),
      requestId: '',
      title: '',
      department: 'Production',
      requester: '',
      priority: 'Medium',
      status: 'Pending',
      notes: '',
    });
  };

  const summary = {
    pending: requests.filter((item) => item.status === 'Pending').length,
    approved: requests.filter((item) => item.status === 'Approved').length,
    review: requests.filter((item) => item.status === 'Review').length,
    total: requests.length,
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
            <h1>Approval Workflow</h1>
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
            <span className="summary-icon"><Clock3 size={20} /></span>
            <div>
              <small>Pending</small>
              <strong>{summary.pending}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><CheckCheck size={20} /></span>
            <div>
              <small>Approved</small>
              <strong>{summary.approved}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><AlertCircle size={20} /></span>
            <div>
              <small>In Review</small>
              <strong>{summary.review}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><FileCheck2 size={20} /></span>
            <div>
              <small>Total Requests</small>
              <strong>{summary.total}</strong>
            </div>
          </div>
        </section>

        <LiveChart data={[18, 26, 32, 22, 38, 44, 50]} color="#ef4444" label="Approval queue trend" />

        <section className="production-shell">
          <div className="production-panel">
            <div className="panel-header">
              <h2>New Approval Request</h2>
            </div>

            <form className="entry-form" onSubmit={handleSubmit}>
              <div className="entry-grid">
                <label>
                  Date
                  <input type="date" name="date" value={formData.date} onChange={handleChange} />
                </label>
                <label>
                  Request ID
                  <input type="text" name="requestId" value={formData.requestId} onChange={handleChange} placeholder="APR-130" />
                </label>
                <label>
                  Request Title
                  <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Bundle release approval" />
                </label>
                <label>
                  Department
                  <select name="department" value={formData.department} onChange={handleChange}>
                    <option>Production</option>
                    <option>Quality</option>
                    <option>WIP</option>
                    <option>Cutting</option>
                    <option>Warehouse</option>
                  </select>
                </label>
                <label>
                  Requester
                  <input type="text" name="requester" value={formData.requester} onChange={handleChange} placeholder="Manager / Supervisor" />
                </label>
                <label>
                  Priority
                  <select name="priority" value={formData.priority} onChange={handleChange}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </label>
                <label>
                  Status
                  <select name="status" value={formData.status} onChange={handleChange}>
                    <option>Pending</option>
                    <option>Review</option>
                    <option>Approved</option>
                  </select>
                </label>
              </div>

              <label>
                Notes
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Provide justification, exception reason, or approval context"
                />
              </label>

              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={() => setFormData({
                  date: new Date().toISOString().slice(0, 10),
                  requestId: '',
                  title: '',
                  department: 'Production',
                  requester: '',
                  priority: 'Medium',
                  status: 'Pending',
                  notes: '',
                })}>Clear</button>
                <button type="submit" className="primary-button">Submit Request</button>
              </div>
            </form>
          </div>

          <div className="production-panel">
            <div className="panel-header">
              <h2>Approval Queue</h2>
            </div>
            <div className="production-table">
              <div className="table-header production-header">
                <span>ID</span>
                <span>Title</span>
                <span>Dept</span>
                <span>Priority</span>
                <span>Status</span>
              </div>
              {requests.map((entry) => (
                <div key={entry.id} className="table-row production-row">
                  <span>{entry.requestId}</span>
                  <span>{entry.title}</span>
                  <span>{entry.department}</span>
                  <span>{entry.priority}</span>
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
