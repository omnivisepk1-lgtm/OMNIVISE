import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, BellRing, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const starterNotifications = [
  { id: 1, title: 'Bundle release pending approval', type: 'Approval', time: '2 min ago', priority: 'High' },
  { id: 2, title: 'Quality defect threshold crossed', type: 'Quality', time: '18 min ago', priority: 'Critical' },
  { id: 3, title: 'Daily production target updated', type: 'Production', time: '1 hour ago', priority: 'Medium' },
  { id: 4, title: 'Document approval received', type: 'Documents', time: '3 hours ago', priority: 'Low' },
];

export function NotificationCenter() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();
  const [notifications, setNotifications] = useState(starterNotifications);

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleMarkRead = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const summary = {
    total: notifications.length,
    critical: notifications.filter((item) => item.priority === 'Critical').length,
    approvals: notifications.filter((item) => item.type === 'Approval').length,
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
            <h1>Notification Center</h1>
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
            <span className="summary-icon"><BellRing size={20} /></span>
            <div>
              <small>Unread</small>
              <strong>{summary.total}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><AlertTriangle size={20} /></span>
            <div>
              <small>Critical</small>
              <strong>{summary.critical}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><FileText size={20} /></span>
            <div>
              <small>Approvals</small>
              <strong>{summary.approvals}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><CheckCircle2 size={20} /></span>
            <div>
              <small>Resolved</small>
              <strong>8</strong>
            </div>
          </div>
        </section>

        <LiveChart data={[12, 18, 15, 26, 30, 35, 40]} color="#ef4444" label="Alert activity trend" />

        <section className="dashboard-section">
          <h2>Inbox</h2>
          <div className="notification-list">
            {notifications.map((item) => (
              <div key={item.id} className="notification-card">
                <div className="notification-head">
                  <span className={`priority-pill ${item.priority.toLowerCase()}`}>{item.priority}</span>
                  <span className="notification-type">{item.type}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.time}</p>
                <button type="button" className="small-button primary-button" onClick={() => handleMarkRead(item.id)}>
                  Mark as read
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
