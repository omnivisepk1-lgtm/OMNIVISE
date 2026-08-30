import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { ArrowLeft, LogOut, Boxes, Package2, Warehouse, AlertTriangle } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const inventoryStats = [
  { label: 'Total Stock', value: '18,420', icon: '📦', color: '#0f3460' },
  { label: 'Raw Material', value: '92%', icon: '🧵', color: '#16213e' },
  { label: 'Stock Accuracy', value: '98.2%', icon: '✓', color: '#0f3460' },
  { label: 'Critical Items', value: '06', icon: '⚠️', color: '#16213e' },
];

const inventoryRows = [
  { item: 'Cotton Fabric', location: 'Warehouse A', qty: '4200 yds', status: 'Healthy' },
  { item: 'Buttons', location: 'Warehouse B', qty: '12400 pcs', status: 'Healthy' },
  { item: 'Labels', location: 'Warehouse C', qty: '8600 pcs', status: 'Low' },
  { item: 'Zippers', location: 'Warehouse A', qty: '2300 pcs', status: 'Critical' },
];

export function InventoryWarehouse() {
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
            <h1>Inventory & Warehouse</h1>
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
            <span className="summary-icon"><Boxes size={20} /></span>
            <div>
              <small>Inventory</small>
              <strong>18.4K</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Package2 size={20} /></span>
            <div>
              <small>In Stock</small>
              <strong>86%</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Warehouse size={20} /></span>
            <div>
              <small>Bins</small>
              <strong>248</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><AlertTriangle size={20} /></span>
            <div>
              <small>Alerts</small>
              <strong>06</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {inventoryStats.map((stat, index) => (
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

        <LiveChart data={[48, 56, 52, 64, 72, 74, 88]} color="#8b5cf6" label="Stock availability trend" />

        <section className="dashboard-section">
          <h2>Material stock overview</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Item</div>
              <div className="col-module">Location</div>
              <div className="col-module">Quantity</div>
              <div className="col-action">Status</div>
            </div>
            {inventoryRows.map((row, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{row.item}</div>
                <div className="col-module">{row.location}</div>
                <div className="col-module">{row.qty}</div>
                <div className="col-action">{row.status}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
