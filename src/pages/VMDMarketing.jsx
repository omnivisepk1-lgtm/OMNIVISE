import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { ArrowLeft, LogOut, Image, Eye, Share2, CheckCircle } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const vmdStats = [
  { label: 'Campaign Assets', value: '24', icon: '🎨', color: '#0f3460' },
  { label: 'Client Approvals', value: '18', icon: '✅', color: '#16213e' },
  { label: 'Pending Review', value: '6', icon: '⏳', color: '#0f3460' },
  { label: 'Live Engagement', value: '8.4K', icon: '👁️', color: '#16213e' },
];

const clientUpdates = [
  { campaign: 'Summer Collection 2026', client: 'Fashion Forward Ltd', status: 'Approved', date: '2026-08-29' },
  { campaign: 'Holiday Promo', client: 'Style Hub Inc', status: 'Pending', date: '2026-08-28' },
  { campaign: 'Seasonal Window Display', client: 'Retail Alliance', status: 'Approved', date: '2026-08-27' },
  { campaign: 'In-Store Marketing', client: 'Global Brands Co', status: 'Revisions Requested', date: '2026-08-26' },
  { campaign: 'Social Media Collection', client: 'Digital Trends', status: 'Approved', date: '2026-08-25' },
];

export function VMDMarketing() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!token) {
    navigate('/login');
    return null;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/portal-hub')}>
            <ArrowLeft size={20} /> Back
          </button>
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>VMD & Marketing</h1>
            <p>{company?.companyName || 'Company Workspace'} | {factory?.factoryName || 'Factory'} </p>
          </div>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">{user?.employeeName}</span>
            <span className="user-role">{user?.roleName}</span>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="page-topbar">
          <div className="summary-card accent">
            <span className="summary-icon"><Image size={20} /></span>
            <div>
              <small>Campaign Assets</small>
              <strong>24</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><CheckCircle size={20} /></span>
            <div>
              <small>Approvals</small>
              <strong>18</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Eye size={20} /></span>
            <div>
              <small>Engagement</small>
              <strong>8.4K</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Share2 size={20} /></span>
            <div>
              <small>Client Updates</small>
              <strong>06</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {vmdStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              style={{ borderLeftColor: stat.color }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <p className="stat-label">{stat.label}</p>
                <h3 className="stat-value">{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </section>

        <LiveChart data={[32, 44, 55, 62, 78, 89, 95]} color="#ec4899" label="Campaign engagement trend" />

        <section className="dashboard-section">
          <h2>Client share updates & approvals</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Campaign</div>
              <div className="col-module">Client</div>
              <div className="col-action">Status</div>
              <div className="col-date">Date</div>
            </div>
            {clientUpdates.map((update, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{update.campaign}</div>
                <div className="col-module">{update.client}</div>
                <div className="col-action">{update.status}</div>
                <div className="col-date">{update.date}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
