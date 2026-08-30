import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { ArrowLeft, LogOut, ShoppingCart, Factory, BadgeDollarSign, AlertCircle } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const procurementStats = [
  { label: 'Open POs', value: '42', icon: '📄', color: '#0f3460' },
  { label: 'On-Time Delivery', value: '96.1%', icon: '✅', color: '#16213e' },
  { label: 'Spend This Month', value: '$186K', icon: '💰', color: '#0f3460' },
  { label: 'Critical Supplier', value: '03', icon: '⚠️', color: '#16213e' },
];

const supplierRows = [
  { supplier: 'Cotton Valley Ltd', category: 'Raw Fabric', onTime: '96%', status: 'Stable' },
  { supplier: 'ThreadWorks Intl', category: 'Accessories', onTime: '92%', status: 'Watch' },
  { supplier: 'LabelCraft', category: 'Packaging', onTime: '98%', status: 'Stable' },
  { supplier: 'ZipPro', category: 'Trims', onTime: '88%', status: 'Critical' },
];

export function SupplierProcurement() {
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
            <h1>Supplier & Procurement</h1>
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
            <span className="summary-icon"><ShoppingCart size={20} /></span>
            <div>
              <small>Open POs</small>
              <strong>42</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Factory size={20} /></span>
            <div>
              <small>Suppliers</small>
              <strong>24</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><BadgeDollarSign size={20} /></span>
            <div>
              <small>Monthly Spend</small>
              <strong>$186K</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><AlertCircle size={20} /></span>
            <div>
              <small>Risk</small>
              <strong>03</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {procurementStats.map((stat, index) => (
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

        <LiveChart data={[48, 54, 58, 62, 70, 76, 82]} color="#f59e0b" label="Procurement performance" />

        <section className="dashboard-section">
          <h2>Supplier performance</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Supplier</div>
              <div className="col-module">Category</div>
              <div className="col-module">On-Time</div>
              <div className="col-action">Status</div>
            </div>
            {supplierRows.map((row, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{row.supplier}</div>
                <div className="col-module">{row.category}</div>
                <div className="col-module">{row.onTime}</div>
                <div className="col-action">{row.status}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
