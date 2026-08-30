import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, FolderOpen, Upload, FileText, Search } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

const starterDocuments = [
  { id: 1, name: 'Tech Pack - Classic Polo', category: 'Design', owner: 'Merchandising', updated: '2026-08-30', status: 'Approved' },
  { id: 2, name: 'Line 03 Operation Bulletin', category: 'Operations', owner: 'Production', updated: '2026-08-30', status: 'Active' },
  { id: 3, name: 'Quality Audit Checklist', category: 'Quality', owner: 'QA', updated: '2026-08-29', status: 'Review' },
  { id: 4, name: 'WIP Transfer Log', category: 'WIP', owner: 'WIP Team', updated: '2026-08-28', status: 'Archived' },
];

export function DocumentCenter() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();
  const [documents, setDocuments] = useState(starterDocuments);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const filteredDocuments = documents.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase()) ||
    item.owner.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpload = () => {
    const name = `New Document ${documents.length + 1}`;
    setDocuments((prev) => [
      {
        id: Date.now(),
        name,
        category: 'Operations',
        owner: user?.employeeName || 'User',
        updated: new Date().toISOString().slice(0, 10),
        status: 'Uploaded',
      },
      ...prev,
    ]);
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
            <h1>Document Center</h1>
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
            <span className="summary-icon"><FolderOpen size={20} /></span>
            <div>
              <small>Documents</small>
              <strong>{documents.length}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><FileText size={20} /></span>
            <div>
              <small>Active</small>
              <strong>{documents.filter((item) => item.status === 'Active' || item.status === 'Approved').length}</strong>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon"><Upload size={20} /></span>
            <div>
              <small>Uploads</small>
              <strong>{documents.filter((item) => item.status === 'Uploaded').length}</strong>
            </div>
          </div>
          <button type="button" className="secondary-button export-button" onClick={handleUpload}>
            <Upload size={16} /> Upload
          </button>
        </section>

        <LiveChart data={[22, 28, 24, 35, 42, 48, 50]} color="#14b8a6" label="Document activity trend" />

        <section className="dashboard-section">
          <h2>Document Library</h2>
          <div className="search-box document-search">
            <Search size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documents, category, or owner"
            />
          </div>

          <div className="document-table">
            <div className="table-header document-header">
              <span>Name</span>
              <span>Category</span>
              <span>Owner</span>
              <span>Updated</span>
              <span>Status</span>
            </div>

            {filteredDocuments.map((doc) => (
              <div key={doc.id} className="table-row document-row">
                <span>{doc.name}</span>
                <span>{doc.category}</span>
                <span>{doc.owner}</span>
                <span>{doc.updated}</span>
                <span className="doc-status">{doc.status}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
