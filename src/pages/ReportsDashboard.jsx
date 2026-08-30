import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, BarChart3, Download, TrendingUp, FileSpreadsheet } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const starterReports = [
  { id: 1, title: 'Daily Production Summary', type: 'Production', value: '94.2%', status: 'Live' },
  { id: 2, title: 'Quality Defect Trend', type: 'Quality', value: '7.4%', status: 'Updated' },
  { id: 3, title: 'WIP Transfer Coverage', type: 'WIP', value: '88.6%', status: 'Live' },
  { id: 4, title: 'Bundle Release Efficiency', type: 'Operations', value: '91.1%', status: 'Updated' },
];

export function ReportsDashboard() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();
  const [reports, setReports] = useState(starterReports);

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleExport = () => {
    const rows = reports.map((report) => ({
      title: report.title,
      type: report.type,
      value: report.value,
      status: report.status,
    }));

    const csv = [
      ['Title', 'Type', 'Value', 'Status'],
      ...rows.map((row) => [row.title, row.type, row.value, row.status]),
    ]
      .map((line) => line.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'omnivise-report-summary.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/department-dashboard')}>
            <ArrowLeft size={20} /> Back
          </button>
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>Reports Dashboard</h1>
            <p>{company?.companyName} | {factory?.factoryName}</p>
          </div>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">{user?.employeeName}</span>
            <span className="user-role">{user?.designation}</span>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="page-topbar">
          <div className="summary-card accent">
            <span className="summary-icon"><BarChart3 size={20} /></span>
            <div>
              <small>Live Metrics</small>
              <strong>4</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><TrendingUp size={20} /></span>
            <div>
              <small>Avg Performance</small>
              <strong>92%</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><FileSpreadsheet size={20} /></span>
            <div>
              <small>Export Ready</small>
              <strong>CSV</strong>
            </div>
          </div>
          <button type="button" className="secondary-button export-button" onClick={handleExport}>
            <Download size={16} /> Export
          </button>
        </section>

        <LiveChart data={[70, 72, 78, 80, 88, 90, 94]} color="#8b5cf6" label="Performance trend" />

        <section className="dashboard-section">
          <h2>Operational Reports</h2>
          <div className="report-grid">
            {reports.map((report) => (
              <div key={report.id} className="report-card">
                <div className="report-topline">
                  <span className="report-badge">{report.type}</span>
                  <span className="report-status">{report.status}</span>
                </div>
                <h3>{report.title}</h3>
                <div className="report-value">{report.value}</div>
                <button type="button" className="small-button primary-button">View Details</button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
