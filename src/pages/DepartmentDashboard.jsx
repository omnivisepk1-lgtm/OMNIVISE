import React, { useEffect } from 'react';
import { useAuthStore } from '../context/authStore';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, ArrowLeft } from 'lucide-react';
import { LiveChart } from '../components/LiveChart';
import '../styles/Dashboard.css';

export function DepartmentDashboard() {
  const navigate = useNavigate();
  const { departmentName } = useParams();
  const { user, company, factory, token, logout } = useAuthStore();

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  const departmentMap = {
    production: 'Production',
    quality: 'Quality',
    wip: 'WIP',
    cutting: 'Cutting',
    finishing: 'Finishing',
    packing: 'Packing',
    warehouse: 'Warehouse',
    cad: 'CAD',
  };

  const requestedDepartment = departmentName ? departmentMap[departmentName.toLowerCase()] || 'Production' : user?.department || 'Production';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const departmentMenus = {
    'Production': [
      { icon: '📝', label: 'Production Entry', desc: 'Enter hourly production data' },
      { icon: '📊', label: 'Hourly Production', desc: 'View hourly production report' },
      { icon: '🔄', label: 'Line Status', desc: 'Check production line status' },
      { icon: '📋', label: 'Operation Bulletin', desc: 'View operation bulletins' },
      { icon: '📈', label: 'Production Reports', desc: 'Generate production reports' },
    ],
    'Quality': [
      { icon: '✓', label: 'Quality Inspection', desc: 'Create quality inspection' },
      { icon: '❌', label: 'DHU Entry', desc: 'Record defective units' },
      { icon: '🏷️', label: 'Defect Classification', desc: 'Classify defects' },
      { icon: '📦', label: 'Bundle Release', desc: 'Release bundles for next process' },
      { icon: '📊', label: 'Quality Reports', desc: 'Generate quality reports' },
    ],
    'WIP': [
      { icon: '📥', label: 'WIP Receive', desc: 'Receive WIP materials' },
      { icon: '📤', label: 'WIP Issue', desc: 'Issue WIP materials' },
      { icon: '↔️', label: 'WIP Transfer', desc: 'Transfer WIP between lines' },
      { icon: '✓', label: 'Bundle Verification', desc: 'Verify bundle details' },
      { icon: '📊', label: 'WIP Reports', desc: 'Generate WIP reports' },
    ],
    'Cutting': [
      { icon: '📋', label: 'Cutting Plan', desc: 'View cutting plan' },
      { icon: '✂️', label: 'Cutting Details', desc: 'Enter cutting details' },
      { icon: '🏷️', label: 'Bundle Number', desc: 'Generate bundle numbers' },
      { icon: '📦', label: 'Bundle Barcode', desc: 'Create bundle barcodes' },
      { icon: '📊', label: 'Cutting Reports', desc: 'Generate cutting reports' },
    ],
  };

  const userDept = requestedDepartment;
  const menus = departmentMenus[userDept] || departmentMenus['Production'];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/factory-dashboard')}>
            <ArrowLeft size={20} /> Back
          </button>
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>{userDept} Portal</h1>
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

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Quick Info */}
        <motion.div
          className="department-info"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="info-card">
            <span className="info-icon">📋</span>
            <div>
              <h3>Department: {userDept}</h3>
              <p>Employee: {user?.employeeName} ({user?.employeeCode})</p>
            </div>
          </div>
        </motion.div>

        <LiveChart data={[46, 54, 52, 66, 74, 78, 80]} color="#764ba2" label={`${userDept} output trend`} />

        {/* Department Functions */}
        <section className="dashboard-section">
          <h2>Department Functions</h2>
          <div className="menu-grid">
            {menus.map((menu, index) => (
              <motion.button
                type="button"
                key={index}
                className="menu-item menu-button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => {
                  if (menu.label === 'Production Entry') {
                    navigate('/production-entry');
                  }
                  if (menu.label === 'Quality Inspection') {
                    navigate('/quality-inspection');
                  }
                  if (menu.label === 'WIP Receive' || menu.label === 'WIP Issue' || menu.label === 'WIP Transfer') {
                    navigate('/wip-management');
                  }
                  if (menu.label === 'Bundle Release') {
                    navigate('/bundle-release');
                  }
                  if (menu.label === 'Approval Workflow') {
                    navigate('/approval-workflow');
                  }
                  if (menu.label === 'Production Reports' || menu.label === 'Quality Reports' || menu.label === 'WIP Reports' || menu.label === 'Cutting Reports') {
                    navigate('/reports-dashboard');
                  }
                  if (menu.label === 'Document Upload' || menu.label === 'Document Management' || menu.label === 'Document Center') {
                    navigate('/document-center');
                  }
                  if (menu.label === 'Notifications' || menu.label === 'Notification Center') {
                    navigate('/notification-center');
                  }
                }}
              >
                <div className="menu-icon">{menu.icon}</div>
                <h3>{menu.label}</h3>
                <p>{menu.desc}</p>
                <div className="menu-action">Click to open →</div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Coming Soon Features */}
        <section className="dashboard-section">
          <h2>Key Features (Coming in Next Steps)</h2>
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-status">🔲</span>
              <div>
                <h4>Real-time Data Entry</h4>
                <p>Enter and track department-specific data in real-time with automatic validation</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-status">🔲</span>
              <div>
                <h4>Live Reporting Dashboard</h4>
                <p>View live hourly reports filtered by date, client, line, order, and style</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-status">🔲</span>
              <div>
                <h4>Approval Workflow</h4>
                <p>Submit requests with automatic notifications to stakeholders</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-status">🔲</span>
              <div>
                <h4>Bundle Movement Tracking</h4>
                <p>Track bundles through each process with quality gates</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-status">🔲</span>
              <div>
                <h4>Document Upload & Management</h4>
                <p>Upload tech packs, operation bulletins, and compliance documents</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-status">🔲</span>
              <div>
                <h4>QMS/Compliance Tracking</h4>
                <p>Track quality audits, findings, and corrective actions</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

const style = document.createElement('style');
style.textContent = `
.back-button {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
}

.department-info {
  margin-bottom: 30px;
}

.info-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 15px;
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.2);
}

.info-icon {
  font-size: 36px;
}

.info-card h3 {
  margin: 0;
  font-size: 18px;
}

.info-card p {
  margin: 5px 0 0 0;
  font-size: 13px;
  opacity: 0.9;
}

.menu-action {
  position: absolute;
  bottom: 15px;
  right: 15px;
  color: #0f3460;
  font-weight: 600;
  opacity: 0;
  transition: all 0.3s ease;
}

.menu-item:hover .menu-action {
  opacity: 1;
}

.features-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.feature-item {
  background: white;
  padding: 20px;
  border-radius: 12px;
  display: flex;
  gap: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.feature-item:hover {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  transform: translateY(-3px);
}

.feature-status {
  font-size: 24px;
  display: flex;
  align-items: flex-start;
}

.feature-item h4 {
  margin: 0 0 5px 0;
  font-size: 14px;
  color: #1a1a2e;
}

.feature-item p {
  margin: 0;
  font-size: 12px;
  color: #666;
  line-height: 1.5;
}

.menu-item {
  position: relative;
}

@media (max-width: 768px) {
  .header-left {
    flex-wrap: wrap;
  }

  .info-card {
    flex-direction: column;
    text-align: center;
  }
}
`;
document.head.appendChild(style);
