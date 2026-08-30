import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, LayoutGrid, Building2, Factory, ArrowRight, ShieldCheck, Gauge, Truck, Boxes, ShoppingCart, Wallet, Palette, Package, TrendingDown, Users } from 'lucide-react';
import { useAuthStore } from '../context/authStore';
import '../styles/Dashboard.css';

export function PortalHub() {
  const navigate = useNavigate();
  const { user, company, factory, token, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const entries = [
    {
      key: 'owner',
      title: 'Super Admin Portal',
      route: '/owner-dashboard',
      icon: <ShieldCheck size={24} />,
      description: 'Company, factory, and system-wide governance overview.',
      badge: 'Global view',
    },
    {
      key: 'factory',
      title: 'Factory Portal',
      route: '/factory-dashboard',
      icon: <Factory size={24} />,
      description: 'Production, workforce, and operational performance across the factory.',
      badge: 'Operations',
    },
    {
      key: 'department',
      title: 'Department Portal',
      route: '/department-dashboard',
      icon: <Building2 size={24} />,
      description: 'Department-specific production, QA, WIP, and workflow tasks.',
      badge: 'Department view',
    },
    {
      key: 'operations',
      title: 'Operations Control Center',
      route: '/operations-control-center',
      icon: <Gauge size={24} />,
      description: 'Live operational command center for output, quality, dispatch, and alerts.',
      badge: 'Live monitor',
    },
    {
      key: 'dispatch',
      title: 'Dispatch & Logistics',
      route: '/dispatch-management',
      icon: <Truck size={24} />,
      description: 'Shipment readiness, cargo movement, and outbound dispatch tracking.',
      badge: 'Outbound',
    },
    {
      key: 'inventory',
      title: 'Inventory & Warehouse',
      route: '/inventory-warehouse',
      icon: <Boxes size={24} />,
      description: 'Raw material, stock movement, and warehouse visibility across sites.',
      badge: 'Stock',
    },
    {
      key: 'procurement',
      title: 'Supplier & Procurement',
      route: '/supplier-procurement',
      icon: <ShoppingCart size={24} />,
      description: 'Supplier management, purchase planning, and procurement risk monitoring.',
      badge: 'Supply',
    },
    {
      key: 'finance',
      title: 'Finance & Payroll',
      route: '/finance-payroll',
      icon: <Wallet size={24} />,
      description: 'Cash flow, payroll, invoices, and financial operations across the business.',
      badge: 'Finance',
    },
    {
      key: 'vmd',
      title: 'VMD & Marketing',
      route: '/vmd-marketing',
      icon: <Palette size={24} />,
      description: 'Visual merchandising, campaign assets, client shares, and approval workflows.',
      badge: 'Marketing',
    },
    {
      key: 'orders',
      title: 'Customer Orders',
      route: '/customer-orders',
      icon: <Package size={24} />,
      description: 'Order tracking, delivery schedules, customer commitments, and production status.',
      badge: 'Orders',
    },
    {
      key: 'quality',
      title: 'Quality Analytics',
      route: '/quality-analytics',
      icon: <TrendingDown size={24} />,
      description: 'Defect trends, quality metrics, supplier performance, and compliance analytics.',
      badge: 'Analytics',
    },
    {
      key: 'hr',
      title: 'HR Management',
      route: '/hr-management',
      icon: <Users size={24} />,
      description: 'Employee records, attendance tracking, leave management, and payroll operations.',
      badge: 'HR',
    },
  ];

  if (!token) {
    navigate('/login');
    return null;
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo">🌐 OMNIVISE</div>
          <div className="header-titles">
            <h1>Portal Hub</h1>
            <p>{company?.companyName || 'Company Workspace'} | {factory?.factoryName || 'Factory Access'}</p>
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
        <section className="portal-header-panel">
          <div className="portal-header-icon">
            <LayoutGrid size={28} />
          </div>
          <div>
            <span className="eyebrow">Workspace selection</span>
            <h2>Choose your OMNIVISE portal</h2>
          </div>
        </section>

        <section className="portal-hub-grid">
          {entries.map((entry, index) => (
            <motion.button
              key={entry.key}
              type="button"
              className="portal-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              onClick={() => navigate(entry.route)}
            >
              <div className="portal-card-top">
                <span className="portal-icon">{entry.icon}</span>
                <span className="portal-badge">{entry.badge}</span>
              </div>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
              <span className="portal-link">
                Open portal <ArrowRight size={16} />
              </span>
            </motion.button>
          ))}
        </section>
      </main>
    </div>
  );
}
