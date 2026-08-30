import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { ArrowLeft, LogOut, Wallet, Briefcase, BadgeDollarSign, Receipt } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const financeStats = [
  { label: 'Net Revenue', value: '$1.24M', icon: '💵', color: '#0f3460' },
  { label: 'Payroll', value: '$412K', icon: '🧾', color: '#16213e' },
  { label: 'Margin', value: '23.8%', icon: '📈', color: '#0f3460' },
  { label: 'Overdue', value: '8', icon: '⚠️', color: '#16213e' },
];

const financeRows = [
  { label: 'Factory Salaries', value: '$142K', status: 'On Track' },
  { label: 'Fabric Supplier Payments', value: '$88K', status: 'Pending' },
  { label: 'Shipping Charges', value: '$32K', status: 'Cleared' },
  { label: 'Export Invoices', value: '$510K', status: 'Outstanding' },
];

export function FinancePayroll() {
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
            <h1>Finance & Payroll</h1>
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
            <span className="summary-icon"><Wallet size={20} /></span>
            <div>
              <small>Cash Flow</small>
              <strong>$1.24M</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Briefcase size={20} /></span>
            <div>
              <small>Payroll</small>
              <strong>$412K</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><BadgeDollarSign size={20} /></span>
            <div>
              <small>Receivables</small>
              <strong>$510K</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Receipt size={20} /></span>
            <div>
              <small>Invoices</small>
              <strong>08</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {financeStats.map((stat, index) => (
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

        <LiveChart data={[44, 52, 58, 66, 74, 78, 86]} color="#8b5cf6" label="Revenue trend" />

        <section className="dashboard-section">
          <h2>Finance overview</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Category</div>
              <div className="col-module">Value</div>
              <div className="col-action">Status</div>
            </div>
            {financeRows.map((row, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{row.label}</div>
                <div className="col-module">{row.value}</div>
                <div className="col-action">{row.status}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
