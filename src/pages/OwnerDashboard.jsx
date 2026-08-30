import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, Building2, TrendingUp, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

export function OwnerDashboard() {
  const navigate = useNavigate();
  const { user, token, logout } = useAuthStore();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    loadDashboardData();
  }, [token, navigate]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/health', {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // For demo purposes, set static data
      setDashboardData({
        totalCompanies: 5,
        totalFactories: 12,
        activeCustomers: 5,
        activeUsers: 248,
        systemStatus: 'Operational',
        recentActivity: [
          { timestamp: '2024-08-30 10:30', user: 'Admin 00002', action: 'Logged In', module: 'Authentication' },
          { timestamp: '2024-08-30 09:15', user: 'Mgr 00003', action: 'Created Report', module: 'Production' },
        ],
      });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <div className="dashboard-loading">Loading...</div>;
  }

  const stats = [
    { label: 'Total Companies', value: dashboardData?.totalCompanies || 0, icon: '🏢', color: '#0f3460' },
    { label: 'Total Factories', value: dashboardData?.totalFactories || 0, icon: '🏭', color: '#16213e' },
    { label: 'Active Customers', value: dashboardData?.activeCustomers || 0, icon: '👥', color: '#0f3460' },
    { label: 'Active Users', value: dashboardData?.activeUsers || 0, icon: '👤', color: '#16213e' },
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo">🌐 OMNIVISE</div>
          <h1>Super Admin Dashboard</h1>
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

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Stats Grid */}
        <section className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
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

        <LiveChart data={[52, 68, 64, 78, 88, 90, 94]} color="#5b67f6" label="System growth" />

        {/* Navigation Menu */}
        <section className="dashboard-section">
          <h2>System Management</h2>
          <div className="menu-grid">
            <motion.button
              type="button"
              className="menu-item menu-button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              onClick={() => navigate('/company-onboarding')}
            >
              <div className="menu-icon">🏢</div>
              <h3>Companies</h3>
              <p>Manage all customer companies</p>
            </motion.button>

            <motion.a
              href="#factories"
              className="menu-item"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
            >
              <div className="menu-icon">🏭</div>
              <h3>Factories</h3>
              <p>Manage factory locations</p>
            </motion.a>

            <motion.button
              type="button"
              className="menu-item menu-button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              onClick={() => navigate('/user-management')}
            >
              <div className="menu-icon">👥</div>
              <h3>Users</h3>
              <p>User administration</p>
            </motion.button>

            <motion.a
              href="#roles"
              className="menu-item"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 }}
            >
              <div className="menu-icon">🔐</div>
              <h3>Roles & Permissions</h3>
              <p>Access control management</p>
            </motion.a>

            <motion.a
              href="#settings"
              className="menu-item"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="menu-icon">⚙️</div>
              <h3>System Settings</h3>
              <p>Configure system settings</p>
            </motion.a>

            <motion.a
              href="#audit"
              className="menu-item"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35 }}
            >
              <div className="menu-icon">📋</div>
              <h3>Audit Logs</h3>
              <p>View system activity logs</p>
            </motion.a>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="dashboard-section">
          <h2>Recent System Activity</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-timestamp">Timestamp</div>
              <div className="col-user">User</div>
              <div className="col-action">Action</div>
              <div className="col-module">Module</div>
            </div>
            {dashboardData?.recentActivity?.map((activity, index) => (
              <div key={index} className="table-row">
                <div className="col-timestamp">{activity.timestamp}</div>
                <div className="col-user">{activity.user}</div>
                <div className="col-action">{activity.action}</div>
                <div className="col-module">{activity.module}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
