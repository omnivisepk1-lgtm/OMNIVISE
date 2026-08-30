import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Download, Plus, UserPlus, CheckCircle2 } from 'lucide-react';
import '../styles/Dashboard.css';

const employeeRows = [
  { employeeCode: '00001', name: 'Imran Ali', department: 'Management', role: 'Software Owner', status: 'Active' },
  { employeeCode: '00002', name: 'Ahmad Hassan', department: 'Management', role: 'Factory Admin', status: 'Active' },
  { employeeCode: '00003', name: 'Fatima Khan', department: 'Production', role: 'Production Manager', status: 'Active' },
  { employeeCode: '00004', name: 'Ali Raza', department: 'Quality', role: 'Quality Manager', status: 'Active' },
  { employeeCode: '00005', name: 'Maria Sheikh', department: 'WIP', role: 'WIP Manager', status: 'Active' },
  { employeeCode: '00006', name: 'Hamid Malik', department: 'Cutting', role: 'Cutting Manager', status: 'Active' },
  { employeeCode: '00101', name: 'Hassan Ali', department: 'Production', role: 'Line Supervisor', status: 'Active' },
  { employeeCode: '00102', name: 'Zainab Bibi', department: 'Production', role: 'Operator', status: 'Active' },
];

export function EmployeeManagement() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filteredEmployees = employeeRows.filter((employee) => {
    const query = search.toLowerCase();
    return (
      employee.name.toLowerCase().includes(query) ||
      employee.employeeCode.includes(query) ||
      employee.department.toLowerCase().includes(query) ||
      employee.role.toLowerCase().includes(query)
    );
  });

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <button type="button" className="back-button" onClick={() => navigate('/user-management')}>
            <ArrowLeft size={18} /> Back
          </button>
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>Employee Management</h1>
            <p>Master list of all personnel, departments, and assignments</p>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="stats-grid">
          <div className="stat-card" style={{ borderLeftColor: '#0f3460' }}>
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <p className="stat-label">Employees</p>
              <h3 className="stat-value">{employeeRows.length}</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: '#16213e' }}>
            <div className="stat-icon">🏭</div>
            <div className="stat-content">
              <p className="stat-label">Departments</p>
              <h3 className="stat-value">16</h3>
            </div>
          </div>
          <div className="stat-card" style={{ borderLeftColor: '#667eea' }}>
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <p className="stat-label">Active</p>
              <h3 className="stat-value">{employeeRows.length}</h3>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Employee Administration</h2>
          <div className="menu-grid">
            <button type="button" className="menu-item menu-button">
              <div className="menu-icon">➕</div>
              <h3>Add Employee</h3>
              <p>Register a new employee and assign factory department access.</p>
            </button>
            <button type="button" className="menu-item menu-button">
              <div className="menu-icon">📥</div>
              <h3>Import CSV</h3>
              <p>Bulk import employee master records from spreadsheet files.</p>
            </button>
            <button type="button" className="menu-item menu-button" onClick={() => navigate('/department-config')}>
              <div className="menu-icon">📄</div>
              <h3>Department Setup</h3>
              <p>Configure factory departments and operational workflow structure.</p>
            </button>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="employee-toolbar">
            <div className="search-box">
              <Search size={16} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search employee, code, role or department"
              />
            </div>
            <div className="toolbar-actions">
              <button type="button" className="secondary-button small-button">
                <Download size={16} /> Export
              </button>
              <button type="button" className="primary-button small-button">
                <UserPlus size={16} /> New Employee
              </button>
            </div>
          </div>

          <div className="activity-table employee-table">
            <div className="table-header">
              <div className="col-user">Employee Code</div>
              <div className="col-module">Name</div>
              <div className="col-module">Department</div>
              <div className="col-module">Role</div>
              <div className="col-action">Status</div>
            </div>
            {filteredEmployees.map((employee, index) => (
              <div key={index} className="table-row">
                <div className="col-user">{employee.employeeCode}</div>
                <div className="col-module">{employee.name}</div>
                <div className="col-module">{employee.department}</div>
                <div className="col-module">{employee.role}</div>
                <div className="col-action status-active"><CheckCircle2 size={14} /> {employee.status}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
