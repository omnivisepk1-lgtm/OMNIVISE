import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { ArrowLeft, LogOut, TrendingDown, AlertTriangle, CheckCircle, BarChart3 } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const qualityStats = [
  { label: 'Defect Rate', value: '1.2%', icon: '🎯', color: '#0f3460', trend: '↓ improved' },
  { label: 'Inspected Units', value: '14.2K', icon: '✓', color: '#16213e', trend: '↑ +8%' },
  { label: 'Rejected Batches', value: '3', icon: '✗', color: '#0f3460', trend: '↓ -2' },
  { label: 'On-Time Quality', value: '97.8%', icon: '⏱️', color: '#16213e', trend: '↑ +1.2%' },
];

const defectAnalysis = [
  { category: 'Stitching Issues', count: '142', percentage: '35%', status: 'High' },
  { category: 'Color Variation', count: '98', percentage: '24%', status: 'Medium' },
  { category: 'Sizing Deviation', count: '87', percentage: '21%', status: 'Medium' },
  { category: 'Material Defects', count: '54', percentage: '13%', status: 'Low' },
  { category: 'Finishing Issues', count: '31', percentage: '8%', status: 'Low' },
];

const supplierQuality = [
  { supplier: 'Fabric Supplier A', quality: '98.5%', batches: '124', rating: '⭐⭐⭐⭐⭐' },
  { supplier: 'Thread Supplier B', quality: '96.2%', batches: '89', rating: '⭐⭐⭐⭐' },
  { supplier: 'Accessories Co', quality: '94.1%', batches: '156', rating: '⭐⭐⭐⭐' },
  { supplier: 'Buttons Ltd', quality: '91.8%', batches: '78', rating: '⭐⭐⭐' },
];

export function QualityAnalytics() {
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
            <h1>Quality Analytics</h1>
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
            <span className="summary-icon"><TrendingDown size={20} /></span>
            <div>
              <small>Defect Rate</small>
              <strong>1.2%</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><CheckCircle size={20} /></span>
            <div>
              <small>Inspected Units</small>
              <strong>14.2K</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><AlertTriangle size={20} /></span>
            <div>
              <small>Rejected Batches</small>
              <strong>3</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><BarChart3 size={20} /></span>
            <div>
              <small>On-Time Quality</small>
              <strong>97.8%</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {qualityStats.map((stat, index) => (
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
                <small className="stat-trend">{stat.trend}</small>
              </div>
            </motion.div>
          ))}
        </section>

        <LiveChart data={[2.8, 2.5, 2.1, 1.8, 1.5, 1.3, 1.2]} color="#10b981" label="Defect rate improvement" />

        <section className="dashboard-section">
          <h2>Defect analysis</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Category</div>
              <div className="col-module">Count</div>
              <div className="col-action">Percentage</div>
              <div className="col-date">Severity</div>
            </div>
            {defectAnalysis.map((defect, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{defect.category}</div>
                <div className="col-module">{defect.count}</div>
                <div className="col-action">{defect.percentage}</div>
                <div className="col-date">
                  <span className={`status-badge ${defect.status.toLowerCase()}`}>
                    {defect.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Supplier quality performance</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Supplier</div>
              <div className="col-module">Quality Rate</div>
              <div className="col-action">Batches</div>
              <div className="col-date">Rating</div>
            </div>
            {supplierQuality.map((supplier, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{supplier.supplier}</div>
                <div className="col-module">{supplier.quality}</div>
                <div className="col-action">{supplier.batches}</div>
                <div className="col-date">{supplier.rating}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
