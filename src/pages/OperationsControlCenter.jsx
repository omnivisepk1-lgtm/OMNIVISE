import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { ArrowLeft, LogOut, Gauge, Factory, ClipboardCheck, BellRing } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const operationsCards = [
  { label: 'Daily Output', value: '94.2%', icon: '📈', color: '#0f3460' },
  { label: 'On-Time Dispatch', value: '91.5%', icon: '🚚', color: '#16213e' },
  { label: 'Quality Yield', value: '97.8%', icon: '✓', color: '#0f3460' },
  { label: 'Open Actions', value: '12', icon: '⚠️', color: '#16213e' },
];

const taskList = [
  { title: 'Production line 03 output is ahead of target', detail: 'Updated 12 minutes ago', status: 'Healthy' },
  { title: 'Bundle release requires approval', detail: '2 pending approvals', status: 'Action' },
  { title: 'Quality inspection passed for finishing', detail: '3 batches cleared', status: 'Healthy' },
  { title: 'Warehouse stock count due today', detail: 'Inventory audit scheduled', status: 'Watch' },
];

const liveFeed = [
  { time: '09:40', module: 'Production', action: 'L03 produced 780 pcs' },
  { time: '09:32', module: 'Quality', action: 'Defect rate improved to 1.8%' },
  { time: '09:15', module: 'Dispatch', action: 'Order 4402 loaded for shipment' },
  { time: '08:55', module: 'HR', action: '3 operators added to finishing' },
];

export function OperationsControlCenter() {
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
            <h1>Operations Control Center</h1>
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
            <span className="summary-icon"><Gauge size={20} /></span>
            <div>
              <small>Current OEE</small>
              <strong>88.4%</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Factory size={20} /></span>
            <div>
              <small>Active Lines</small>
              <strong>12</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><ClipboardCheck size={20} /></span>
            <div>
              <small>QA Pass</small>
              <strong>97.8%</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><BellRing size={20} /></span>
            <div>
              <small>Alerts</small>
              <strong>04</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {operationsCards.map((card, index) => (
            <motion.div
              key={card.label}
              className="stat-card"
              style={{ borderLeftColor: card.color }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="stat-icon">{card.icon}</div>
              <div className="stat-content">
                <p className="stat-label">{card.label}</p>
                <h3 className="stat-value">{card.value}</h3>
              </div>
            </motion.div>
          ))}
        </section>

        <LiveChart data={[72, 78, 76, 84, 90, 88, 96]} color="#0ea5e9" label="Operations performance" />

        <section className="dashboard-section">
          <h2>Priority actions</h2>
          <div className="menu-grid">
            {taskList.map((task, index) => (
              <motion.div
                key={task.title}
                className="menu-item"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="menu-icon">{task.status === 'Healthy' ? '✅' : task.status === 'Action' ? '⚡' : '📌'}</div>
                <h3>{task.title}</h3>
                <p>{task.detail}</p>
                <div className="menu-action">{task.status}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Live operations feed</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-timestamp">Time</div>
              <div className="col-module">Module</div>
              <div className="col-action">Action</div>
            </div>
            {liveFeed.map((entry, index) => (
              <div key={index} className="table-row">
                <div className="col-timestamp">{entry.time}</div>
                <div className="col-module">{entry.module}</div>
                <div className="col-action">{entry.action}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
