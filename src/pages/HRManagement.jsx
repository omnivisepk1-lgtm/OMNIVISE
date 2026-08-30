import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { motion } from 'framer-motion';
import { ArrowLeft, LogOut, Users, Calendar, DollarSign, CheckCircle } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const hrStats = [
  { label: 'Total Employees', value: '342', icon: '👥', color: '#0f3460' },
  { label: 'Present Today', value: '289', icon: '✓', color: '#16213e' },
  { label: 'On Leave', value: '28', icon: '📅', color: '#0f3460' },
  { label: 'Payroll Pending', value: '5', icon: '💰', color: '#16213e' },
];

const employeeRecords = [
  { empID: 'EMP-001', name: 'IMRAN ALI', department: 'Operations', status: 'Active', attendance: '94%', salary: 'On-Time' },
  { empID: 'EMP-002', name: 'Ahmed Hassan', department: 'Production', status: 'Active', attendance: '92%', salary: 'On-Time' },
  { empID: 'EMP-003', name: 'Fatima Khan', department: 'Quality', status: 'On Leave', attendance: '88%', salary: 'On-Time' },
  { empID: 'EMP-004', name: 'Muhammad Ali', department: 'Logistics', status: 'Active', attendance: '96%', salary: 'Processed' },
  { empID: 'EMP-005', name: 'Sarah Ahmed', department: 'Finance', status: 'Active', attendance: '98%', salary: 'On-Time' },
];

const leaveRequests = [
  { employee: 'Fatima Khan', type: 'Annual Leave', from: '2026-09-01', to: '2026-09-05', status: 'Approved', days: 5 },
  { employee: 'Hassan Ibrahim', type: 'Sick Leave', from: '2026-08-30', to: '2026-08-31', status: 'Approved', days: 2 },
  { employee: 'Ayesha Malik', type: 'Personal Leave', from: '2026-09-10', to: '2026-09-10', status: 'Pending', days: 1 },
  { employee: 'Omar Khan', type: 'Annual Leave', from: '2026-09-15', to: '2026-09-22', status: 'Pending', days: 8 },
];

export function HRManagement() {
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
            <h1>HR Management</h1>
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
            <span className="summary-icon"><Users size={20} /></span>
            <div>
              <small>Total Employees</small>
              <strong>342</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><CheckCircle size={20} /></span>
            <div>
              <small>Present Today</small>
              <strong>289</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Calendar size={20} /></span>
            <div>
              <small>On Leave</small>
              <strong>28</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><DollarSign size={20} /></span>
            <div>
              <small>Payroll Pending</small>
              <strong>5</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {hrStats.map((stat, index) => (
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

        <LiveChart data={[265, 278, 285, 288, 289, 289, 289]} color="#f59e0b" label="Daily attendance trend" />

        <section className="dashboard-section">
          <h2>Employee records</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">EMP ID</div>
              <div className="col-module">Name</div>
              <div className="col-action">Department</div>
              <div className="col-date">Status</div>
              <div className="col-status">Attendance</div>
            </div>
            {employeeRecords.map((emp, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{emp.empID}</div>
                <div className="col-module">{emp.name}</div>
                <div className="col-action">{emp.department}</div>
                <div className="col-date">{emp.status}</div>
                <div className="col-status">{emp.attendance}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Leave requests & approvals</h2>
          <div className="activity-table">
            <div className="table-header">
              <div className="col-user">Employee</div>
              <div className="col-module">Type</div>
              <div className="col-action">Duration</div>
              <div className="col-date">Days</div>
              <div className="col-status">Status</div>
            </div>
            {leaveRequests.map((leave, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{leave.employee}</div>
                <div className="col-module">{leave.type}</div>
                <div className="col-action">{leave.from} to {leave.to}</div>
                <div className="col-date">{leave.days}</div>
                <div className="col-status">
                  <span className={`status-badge ${leave.status.toLowerCase()}`}>
                    {leave.status}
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
