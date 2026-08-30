import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Shield, UserCog, Users } from 'lucide-react';
import '../styles/Dashboard.css';

const userRows = [
  { name: 'Ahmad Hassan', role: 'Factory Admin', department: 'Management', status: 'Active' },
  { name: 'Fatima Khan', role: 'Production Manager', department: 'Production', status: 'Active' },
  { name: 'Ali Raza', role: 'Quality Manager', department: 'Quality', status: 'Active' },
  { name: 'Hassan Ali', role: 'Line Supervisor', department: 'Production', status: 'Active' },
  { name: 'Zainab Bibi', role: 'Operator', department: 'Production', status: 'Active' },
];

export function UserManagement() {
  const navigate = useNavigate();

  const summary = useMemo(() => ({
    total: userRows.length,
    active: userRows.filter((u) => u.status === 'Active').length,
    roles: ['Factory Admin', 'Production Manager', 'Quality Manager', 'Line Supervisor', 'Operator'],
  }), []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <button type="button" className="back-button" onClick={() => navigate('/owner-dashboard')}>
            <ArrowLeft size={18} /> Back
          </button>
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>User Management</h1>
            <p>Factory user onboarding and role administration</p>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="stats-grid">
          <div className="stat-card" style={{ borderLeftColor: '#0f3460' }}>
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <p className="stat-label">Total Users</p>
              <h3 className="stat-value">{summary.total}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: '#16213e' }}>
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <p className="stat-label">Active Accounts</p>
              <h3 className="stat-value">{summary.active}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: '#667eea' }}>
            <div className="stat-icon">🔐</div>
            <div className="stat-content">
              <p className="stat-label">Roles</p>
              <h3 className="stat-value">{summary.roles.length}</h3>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Access Controls</h2>
          <div className="menu-grid">
            <button type="button" className="menu-item menu-button">
              <div className="menu-icon">➕</div>
              <h3>Add New User</h3>
              <p>Create a new employee and assign role-level permissions.</p>
            </button>
            <button type="button" className="menu-item menu-button" onClick={() => navigate('/employee-management')}>
              <div className="menu-icon">👤</div>
              <h3>Manage Profiles</h3>
              <p>Update personal information, departments, and contact data.</p>
            </button>
            <button type="button" className="menu-item menu-button">
              <div className="menu-icon">🛡️</div>
              <h3>Role Permissions</h3>
              <p>Manage permission grants for each business role.</p>
            </button>
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Existing Users</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Name</div>
              <div className="col-module">Role</div>
              <div className="col-module">Department</div>
              <div className="col-action">Status</div>
            </div>
            {userRows.map((user, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{user.name}</div>
                <div className="col-module">{user.role}</div>
                <div className="col-module">{user.department}</div>
                <div className="col-action">{user.status}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
