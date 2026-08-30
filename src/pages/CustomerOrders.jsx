import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { ArrowLeft, LogOut, ShoppingBag, Clock, Truck, AlertCircle } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const orderStats = [
  { label: 'Active Orders', value: '42', icon: '📦', color: '#0f3460' },
  { label: 'On Schedule', value: '36', icon: '✅', color: '#16213e' },
  { label: 'Delayed', value: '4', icon: '⚠️', color: '#0f3460' },
  { label: 'Ready to Ship', value: '8', icon: '🚚', color: '#16213e' },
];

const orderList = [
  { orderID: 'ORD-2026-8842', customer: 'Fashion Forward Ltd', items: '2,400 units', dueDate: '2026-09-05', status: 'In Production', progress: 75 },
  { orderID: 'ORD-2026-8841', customer: 'Style Hub Inc', items: '1,800 units', dueDate: '2026-09-08', status: 'QA Inspection', progress: 85 },
  { orderID: 'ORD-2026-8840', customer: 'Retail Alliance', items: '3,200 units', dueDate: '2026-09-02', status: 'Delayed', progress: 60 },
  { orderID: 'ORD-2026-8839', customer: 'Global Brands Co', items: '1,500 units', dueDate: '2026-09-10', status: 'Planned', progress: 20 },
  { orderID: 'ORD-2026-8838', customer: 'Digital Trends', items: '2,100 units', dueDate: '2026-09-12', status: 'Ready', progress: 100 },
];

export function CustomerOrders() {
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
            <h1>Customer Orders</h1>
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
            <span className="summary-icon"><ShoppingBag size={20} /></span>
            <div>
              <small>Active Orders</small>
              <strong>42</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Clock size={20} /></span>
            <div>
              <small>On Schedule</small>
              <strong>36</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><AlertCircle size={20} /></span>
            <div>
              <small>Delayed</small>
              <strong>4</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Truck size={20} /></span>
            <div>
              <small>Ready to Ship</small>
              <strong>8</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {orderStats.map((stat, index) => (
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

        <LiveChart data={[28, 35, 38, 40, 42, 42, 42]} color="#06b6d4" label="Order volume trend" />

        <section className="dashboard-section">
          <h2>Active customer orders</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Order ID</div>
              <div className="col-module">Customer</div>
              <div className="col-action">Items</div>
              <div className="col-date">Due Date</div>
              <div className="col-status">Status</div>
            </div>
            {orderList.map((order, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{order.orderID}</div>
                <div className="col-module">{order.customer}</div>
                <div className="col-action">{order.items}</div>
                <div className="col-date">{order.dueDate}</div>
                <div className="col-status">
                  <span className={`status-badge ${order.status.toLowerCase().replace(' ', '-')}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
