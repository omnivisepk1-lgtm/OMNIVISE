import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { ArrowLeft, LogOut, Truck, PackageCheck, Warehouse, PlaneTakeoff } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const dispatchStats = [
  { label: 'Ready to Ship', value: '248', icon: '📦', color: '#0f3460' },
  { label: 'In Transit', value: '32', icon: '🚚', color: '#16213e' },
  { label: 'On-Time Rate', value: '94.7%', icon: '✅', color: '#0f3460' },
  { label: 'Delayed', value: '4', icon: '⚠️', color: '#16213e' },
];

const shipments = [
  { order: 'OM-4402', destination: 'Lahore to UAE', status: 'Ready', eta: 'Today' },
  { order: 'OM-4411', destination: 'Karachi to EU', status: 'In Transit', eta: '2 days' },
  { order: 'OM-4420', destination: 'Faisalabad to USA', status: 'Hold', eta: 'Review' },
  { order: 'OM-4428', destination: 'Islamabad to Local', status: 'Ready', eta: 'Tomorrow' },
];

export function DispatchManagement() {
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
            <h1>Dispatch & Logistics</h1>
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
            <span className="summary-icon"><Truck size={20} /></span>
            <div>
              <small>Dispatches</small>
              <strong>248</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><PackageCheck size={20} /></span>
            <div>
              <small>Completed</small>
              <strong>214</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Warehouse size={20} /></span>
            <div>
              <small>Warehouse</small>
              <strong>08</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><PlaneTakeoff size={20} /></span>
            <div>
              <small>Outbound</small>
              <strong>12</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {dispatchStats.map((stat, index) => (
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

        <LiveChart data={[55, 60, 58, 70, 74, 82, 86]} color="#16a34a" label="Dispatch volume trend" />

        <section className="dashboard-section">
          <h2>Shipment overview</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Order</div>
              <div className="col-module">Destination</div>
              <div className="col-module">Status</div>
              <div className="col-action">ETA</div>
            </div>
            {shipments.map((item, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{item.order}</div>
                <div className="col-module">{item.destination}</div>
                <div className="col-module">{item.status}</div>
                <div className="col-action">{item.eta}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
