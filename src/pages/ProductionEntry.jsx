import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, TrendingUp, CheckCircle2, ClipboardList, Plus } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const starterEntries = [
  {
    id: 1,
    date: '2026-08-30',
    orderNo: 'OM-2048',
    style: 'Classic Polo',
    line: 'L-03',
    buyer: 'Urban Knit',
    planned: 420,
    output: 398,
    defects: 7,
    efficiency: 95,
    status: 'Ready',
  },
  {
    id: 2,
    date: '2026-08-30',
    orderNo: 'OM-2051',
    style: 'Cargo Denim',
    line: 'L-05',
    buyer: 'North Harbor',
    planned: 480,
    output: 452,
    defects: 9,
    efficiency: 94,
    status: 'In Review',
  },
  {
    id: 3,
    date: '2026-08-30',
    orderNo: 'OM-2054',
    style: 'Soft Shell',
    line: 'L-02',
    buyer: 'Blue Ridge',
    planned: 360,
    output: 330,
    defects: 6,
    efficiency: 92,
    status: 'Stable',
  },
];

export function ProductionEntry() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();
  const [entries, setEntries] = useState(starterEntries);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().slice(0, 10),
    orderNo: '',
    style: '',
    line: '',
    buyer: '',
    planned: '',
    output: '',
    defects: '',
    remarks: '',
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

    if (!formData.orderNo || !formData.style || !formData.line) {
      return;
    }

    const planned = Number(formData.planned) || 0;
    const output = Number(formData.output) || 0;
    const defects = Number(formData.defects) || 0;
    const efficiency = planned ? Math.round((output / planned) * 100) : 0;

    const newEntry = {
      id: Date.now(),
      date: formData.date,
      orderNo: formData.orderNo,
      style: formData.style,
      line: formData.line,
      buyer: formData.buyer || 'General Buyer',
      planned,
      output,
      defects,
      efficiency,
      status: efficiency >= 90 ? 'Ready' : 'Monitor',
    };

    setEntries((prev) => [newEntry, ...prev]);
    setFormData({
      date: new Date().toISOString().slice(0, 10),
      orderNo: '',
      style: '',
      line: '',
      buyer: '',
      planned: '',
      output: '',
      defects: '',
      remarks: '',
    });
  };

  const summary = {
    todayOutput: entries.reduce((sum, item) => sum + item.output, 0),
    avgEfficiency: Math.round(entries.reduce((sum, item) => sum + item.efficiency, 0) / entries.length),
    totalDefects: entries.reduce((sum, item) => sum + item.defects, 0),
    activeLines: new Set(entries.map((item) => item.line)).size,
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
            <h1>Production Entry</h1>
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
            <span className="summary-icon"><ClipboardList size={20} /></span>
            <div>
              <small>Today Output</small>
              <strong>{summary.todayOutput}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><TrendingUp size={20} /></span>
            <div>
              <small>Avg Efficiency</small>
              <strong>{summary.avgEfficiency}%</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><CheckCircle2 size={20} /></span>
            <div>
              <small>Defects Logged</small>
              <strong>{summary.totalDefects}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Plus size={20} /></span>
            <div>
              <small>Active Lines</small>
              <strong>{summary.activeLines}</strong>
            </div>
          </div>
        </section>

        <LiveChart data={[58, 62, 60, 72, 81, 88, 92]} color="#0f3460" label="Daily production trend" />

        <section className="production-shell">
          <div className="production-panel">
            <div className="panel-header">
              <h2>Daily Production Input</h2>
            </div>

            <form className="entry-form" onSubmit={handleSubmit}>
              <div className="entry-grid">
                <label>
                  Date
                  <input type="date" name="date" value={formData.date} onChange={handleChange} />
                </label>
                <label>
                  Order Number
                  <input type="text" name="orderNo" value={formData.orderNo} onChange={handleChange} placeholder="OM-2060" />
                </label>
                <label>
                  Style
                  <input type="text" name="style" value={formData.style} onChange={handleChange} placeholder="Style name" />
                </label>
                <label>
                  Production Line
                  <input type="text" name="line" value={formData.line} onChange={handleChange} placeholder="L-03" />
                </label>
                <label>
                  Buyer
                  <input type="text" name="buyer" value={formData.buyer} onChange={handleChange} placeholder="Buyer name" />
                </label>
                <label>
                  Planned Quantity
                  <input type="number" name="planned" value={formData.planned} onChange={handleChange} placeholder="0" />
                </label>
                <label>
                  Output Quantity
                  <input type="number" name="output" value={formData.output} onChange={handleChange} placeholder="0" />
                </label>
                <label>
                  Defects Qty
                  <input type="number" name="defects" value={formData.defects} onChange={handleChange} placeholder="0" />
                </label>
              </div>

              <label>
                Remarks
                <textarea
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Add relevant remarks, notes, or line issues"
                />
              </label>

              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={() => setFormData({
                  date: new Date().toISOString().slice(0, 10),
                  orderNo: '',
                  style: '',
                  line: '',
                  buyer: '',
                  planned: '',
                  output: '',
                  defects: '',
                  remarks: '',
                })}>Clear</button>
                <button type="submit" className="primary-button">Save Production Entry</button>
              </div>
            </form>
          </div>

          <div className="production-panel">
            <div className="panel-header">
              <h2>Recent Entries</h2>
            </div>
            <div className="production-table">
              <div className="table-header production-header">
                <span>Order</span>
                <span>Style</span>
                <span>Line</span>
                <span>Output</span>
                <span>Eff.</span>
              </div>
              {entries.map((entry) => (
                <div key={entry.id} className="table-row production-row">
                  <span>{entry.orderNo}</span>
                  <span>{entry.style}</span>
                  <span>{entry.line}</span>
                  <span>{entry.output}</span>
                  <span>{entry.efficiency}%</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
