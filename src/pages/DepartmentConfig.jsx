import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, Plus, Users, Building2, Briefcase, CheckCircle2, Settings2 } from 'lucide-react';
import '../styles/Dashboard.css';

const initialDepartments = [
  {
    id: 1,
    name: 'Production',
    code: 'PROD',
    head: 'Production Manager',
    workers: 120,
    status: 'Active',
    type: 'Core Operations',
    description: 'Daily production entry, efficiency, and line monitoring.',
  },
  {
    id: 2,
    name: 'Quality',
    code: 'QA',
    head: 'QA Manager',
    workers: 44,
    status: 'Active',
    type: 'Inspection',
    description: 'Quality checking, defect analysis, and bundle release.',
  },
  {
    id: 3,
    name: 'Cutting',
    code: 'CUT',
    head: 'Cutting In-charge',
    workers: 32,
    status: 'Active',
    type: 'Pre-Production',
    description: 'Cutting plan, bundle creation, and material preparation.',
  },
  {
    id: 4,
    name: 'WIP',
    code: 'WIP',
    head: 'WIP Supervisor',
    workers: 28,
    status: 'Monitoring',
    type: 'Flow Control',
    description: 'Movement tracking, transfer record, and in-process visibility.',
  },
];

export function DepartmentConfig() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();
  const [departments, setDepartments] = useState(initialDepartments);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    head: '',
    workers: '',
    type: 'Core Operations',
    description: '',
  });

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.code) {
      return;
    }

    const newDepartment = {
      id: Date.now(),
      name: formData.name,
      code: formData.code.toUpperCase(),
      head: formData.head || 'To be assigned',
      workers: Number(formData.workers) || 0,
      status: 'Draft',
      type: formData.type,
      description: formData.description || 'Department configuration pending setup.',
    };

    setDepartments((prev) => [newDepartment, ...prev]);
    setFormData({
      name: '',
      code: '',
      head: '',
      workers: '',
      type: 'Core Operations',
      description: '',
    });
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/factory-dashboard')}>
            <ArrowLeft size={20} /> Back
          </button>
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>Department Configuration</h1>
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
            <span className="summary-icon"><Building2 size={20} /></span>
            <div>
              <small>Total Departments</small>
              <strong>{departments.length}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Users size={20} /></span>
            <div>
              <small>Assigned Workforce</small>
              <strong>{departments.reduce((sum, item) => sum + item.workers, 0)}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><CheckCircle2 size={20} /></span>
            <div>
              <small>Active Units</small>
              <strong>{departments.filter((item) => item.status === 'Active').length}</strong>
            </div>
          </div>
        </section>

        <section className="config-layout">
          <div className="config-panel">
            <div className="panel-header">
              <h2><Settings2 size={18} /> Create Department</h2>
            </div>
            <form className="config-form" onSubmit={handleSubmit}>
              <div className="field-row">
                <label>
                  Department Name
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Merchandising"
                  />
                </label>
                <label>
                  Code
                  <input
                    type="text"
                    name="code"
                    value={formData.code}
                    onChange={handleChange}
                    placeholder="e.g. MER"
                  />
                </label>
              </div>

              <div className="field-row">
                <label>
                  Department Head
                  <input
                    type="text"
                    name="head"
                    value={formData.head}
                    onChange={handleChange}
                    placeholder="Manager / Supervisor name"
                  />
                </label>
                <label>
                  Worker Count
                  <input
                    type="number"
                    name="workers"
                    value={formData.workers}
                    onChange={handleChange}
                    placeholder="0"
                  />
                </label>
              </div>

              <label>
                Department Type
                <select name="type" value={formData.type} onChange={handleChange}>
                  <option>Core Operations</option>
                  <option>Pre-Production</option>
                  <option>Flow Control</option>
                  <option>Inspection</option>
                  <option>Support</option>
                </select>
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe the department responsibility and process scope"
                />
              </label>

              <button type="submit" className="primary-button">
                <Plus size={16} /> Add Department
              </button>
            </form>
          </div>

          <div className="config-panel list-panel">
            <div className="panel-header">
              <h2><Briefcase size={18} /> Department Directory</h2>
            </div>
            <div className="department-list">
              {departments.map((dept) => (
                <div key={dept.id} className="department-card">
                  <div className="department-card-top">
                    <div>
                      <h3>{dept.name}</h3>
                      <span className="dept-code">{dept.code}</span>
                    </div>
                    <span className={`status-badge ${dept.status.toLowerCase().replace(/\s+/g, '-')}`}>
                      {dept.status}
                    </span>
                  </div>
                  <p>{dept.description}</p>
                  <div className="dept-meta">
                    <span><strong>Head:</strong> {dept.head}</span>
                    <span><strong>Type:</strong> {dept.type}</span>
                    <span><strong>Workers:</strong> {dept.workers}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
