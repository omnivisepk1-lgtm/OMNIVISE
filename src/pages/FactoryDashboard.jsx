import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import axios from 'axios';
import { motion } from 'framer-motion';
import { LogOut, Users, Briefcase, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

export function FactoryDashboard() {
  const navigate = useNavigate();
  const { user, factory, company, token, logout } = useAuthStore();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    loadDashboardData();
  }, [token, factory?.factoryId, navigate]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      if (factory?.factoryId) {
        const response = await axios.get(
          `http://localhost:5000/api/factories/${factory.factoryId}/dashboard`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setDashboardData(response.data);
      }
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

  const kpiStats = [
    { label: 'Total Employees', value: dashboardData?.totalEmployees || 0, icon: '👥', color: '#0f3460' },
    { label: 'Active Users', value: dashboardData?.activeUsers || 0, icon: '✓', color: '#16213e' },
    { label: 'Departments', value: dashboardData?.departments?.length || 0, icon: '📊', color: '#0f3460' },
    { label: 'Lines Active', value: 12, icon: '⚙️', color: '#16213e' },
  ];

  const departments = [
    { id: 1, name: 'Production', icon: '🏗️', users: 45, status: 'active' },
    { id: 2, name: 'Quality', icon: '✅', users: 12, status: 'active' },
    { id: 3, name: 'WIP', icon: '📦', users: 8, status: 'active' },
    { id: 4, name: 'Cutting', icon: '✂️', users: 15, status: 'active' },
    { id: 5, name: 'Finishing', icon: '🎨', users: 18, status: 'active' },
    { id: 6, name: 'Packing', icon: '📮', users: 10, status: 'active' },
    { id: 7, name: 'Warehouse', icon: '🏢', users: 9, status: 'active' },
    { id: 8, name: 'CAD', icon: '🖼️', users: 6, status: 'active' },
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>Factory Dashboard</h1>
            <p>{company?.companyName} | {factory?.factoryName}</p>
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

      {/* Main Content */}
      <main className="dashboard-main">
        {/* KPI Stats */}
        <section className="stats-grid">
          {kpiStats.map((stat, index) => (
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

        {/* Quick Stats */}
        <div className="quick-stats">
          <motion.div className="quick-stat" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <span className="quick-icon">📈</span>
            <div>
              <p>Production Status</p>
              <h3>{dashboardData?.productionStatus?.achievement || 0}%</h3>
            </div>
          </motion.div>
          
          <motion.div className="quick-stat" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
            <span className="quick-icon">✅</span>
            <div>
              <p>Quality Pass Rate</p>
              <h3>{dashboardData?.qualityStatus?.passRate || 0}%</h3>
            </div>
          </motion.div>

          <motion.div className="quick-stat" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
            <span className="quick-icon">⚡</span>
            <div>
              <p>Efficiency</p>
              <h3>{dashboardData?.efficiency?.current || 0}%</h3>
            </div>
          </motion.div>
        </div>

        <LiveChart data={[64, 72, 68, 80, 86, 90, 94]} color="#00b894" label="Factory output" />

        {/* Department Cards */}
        <section className="dashboard-section">
          <h2>Departments Overview</h2>
          <div className="department-grid">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                className="department-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigate(`/department/${dept.name.toLowerCase().replace(/\s+/g, '-')}`)}
              >
                <div className="dept-header">
                  <span className="dept-icon">{dept.icon}</span>
                  <span className="dept-status" style={{ background: dept.status === 'active' ? '#4caf50' : '#ccc' }}></span>
                </div>
                <h3>{dept.name}</h3>
                <p className="dept-users">{dept.users} users</p>
                <div className="dept-action">View →</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Factory Management Menu */}
        <section className="dashboard-section">
          <h2>Factory Management</h2>
          <div className="menu-grid">
            <motion.button type="button" className="menu-item menu-button" onClick={() => navigate('/employee-management')}>
              <div className="menu-icon">👥</div>
              <h3>Manage Employees</h3>
              <p>Import and manage employee data</p>
            </motion.button>

            <motion.button type="button" className="menu-item menu-button" onClick={() => navigate('/department-config')}>
              <div className="menu-icon">📊</div>
              <h3>Manage Departments</h3>
              <p>Department setup and configuration</p>
            </motion.button>

            <motion.button type="button" className="menu-item menu-button" onClick={() => navigate('/user-management')}>
              <div className="menu-icon">🔐</div>
              <h3>User Permissions</h3>
              <p>Role and permission management</p>
            </motion.button>

            <motion.button type="button" className="menu-item menu-button" onClick={() => navigate('/factory-dashboard')}>
              <div className="menu-icon">⚙️</div>
              <h3>Factory Settings</h3>
              <p>Factory configuration</p>
            </motion.button>

            <motion.button type="button" className="menu-item menu-button" onClick={() => navigate('/notification-center')}>
              <div className="menu-icon">📋</div>
              <h3>Audit Logs</h3>
              <p>View factory activity logs</p>
            </motion.button>

            <motion.button type="button" className="menu-item menu-button" onClick={() => navigate('/reports-dashboard')}>
              <div className="menu-icon">📈</div>
              <h3>Reports</h3>
              <p>Generate factory reports</p>
            </motion.button>
          </div>
        </section>
      </main>
    </div>
  );
}
