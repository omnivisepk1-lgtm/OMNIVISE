import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import { useAuthStore } from './context/authStore';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { OwnerDashboard } from './pages/OwnerDashboard';
import { FactoryDashboard } from './pages/FactoryDashboard';
import { DepartmentDashboard } from './pages/DepartmentDashboard';
import { CompanyOnboarding } from './pages/CompanyOnboarding';
import { UserManagement } from './pages/UserManagement';
import { EmployeeManagement } from './pages/EmployeeManagement';
import { DepartmentConfig } from './pages/DepartmentConfig';
import { ProductionEntry } from './pages/ProductionEntry';
import { QualityInspection } from './pages/QualityInspection';
import { WIPManagement } from './pages/WIPManagement';
import { BundleRelease } from './pages/BundleRelease';
import { ApprovalWorkflow } from './pages/ApprovalWorkflow';
import { ReportsDashboard } from './pages/ReportsDashboard';
import { DocumentCenter } from './pages/DocumentCenter';
import { NotificationCenter } from './pages/NotificationCenter';
import { PortalHub } from './pages/PortalHub';
import { OperationsControlCenter } from './pages/OperationsControlCenter';
import { DispatchManagement } from './pages/DispatchManagement';
import { InventoryWarehouse } from './pages/InventoryWarehouse';
import { SupplierProcurement } from './pages/SupplierProcurement';
import { FinancePayroll } from './pages/FinancePayroll';
import { VMDMarketing } from './pages/VMDMarketing';
import { CustomerOrders } from './pages/CustomerOrders';
import { QualityAnalytics } from './pages/QualityAnalytics';
import { HRManagement } from './pages/HRManagement';
import './App.css';

// Setup axios interceptors for token
function AxiosInterceptor() {
  const { token } = useAuthStore();

  useEffect(() => {
    const interceptor = axios.interceptors.request.use((config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    return () => axios.interceptors.request.eject(interceptor);
  }, [token]);

  return null;
}

function App() {
  return (
    <Router>
      <AxiosInterceptor />
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
          path="/portal-hub"
          element={
            <ProtectedRoute>
              <PortalHub />
            </ProtectedRoute>
          }
        />
        <Route
          path="/operations-control-center"
          element={
            <ProtectedRoute>
              <OperationsControlCenter />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dispatch-management"
          element={
            <ProtectedRoute>
              <DispatchManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/inventory-warehouse"
          element={
            <ProtectedRoute>
              <InventoryWarehouse />
            </ProtectedRoute>
          }
        />
        <Route
          path="/supplier-procurement"
          element={
            <ProtectedRoute>
              <SupplierProcurement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/finance-payroll"
          element={
            <ProtectedRoute>
              <FinancePayroll />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vmd-marketing"
          element={
            <ProtectedRoute>
              <VMDMarketing />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer-orders"
          element={
            <ProtectedRoute>
              <CustomerOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quality-analytics"
          element={
            <ProtectedRoute>
              <QualityAnalytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr-management"
          element={
            <ProtectedRoute>
              <HRManagement />
            </ProtectedRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/owner-dashboard"
          element={
            <ProtectedRoute>
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/factory-dashboard"
          element={
            <ProtectedRoute>
              <FactoryDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/department-dashboard"
          element={
            <ProtectedRoute>
              <DepartmentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/department/:departmentName"
          element={
            <ProtectedRoute>
              <DepartmentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/company-onboarding"
          element={
            <ProtectedRoute>
              <CompanyOnboarding />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user-management"
          element={
            <ProtectedRoute>
              <UserManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee-management"
          element={
            <ProtectedRoute>
              <EmployeeManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/department-config"
          element={
            <ProtectedRoute>
              <DepartmentConfig />
            </ProtectedRoute>
          }
        />
        <Route
          path="/production-entry"
          element={
            <ProtectedRoute>
              <ProductionEntry />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quality-inspection"
          element={
            <ProtectedRoute>
              <QualityInspection />
            </ProtectedRoute>
          }
        />
        <Route
          path="/wip-management"
          element={
            <ProtectedRoute>
              <WIPManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bundle-release"
          element={
            <ProtectedRoute>
              <BundleRelease />
            </ProtectedRoute>
          }
        />
        <Route
          path="/approval-workflow"
          element={
            <ProtectedRoute>
              <ApprovalWorkflow />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports-dashboard"
          element={
            <ProtectedRoute>
              <ReportsDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/document-center"
          element={
            <ProtectedRoute>
              <DocumentCenter />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notification-center"
          element={
            <ProtectedRoute>
              <NotificationCenter />
            </ProtectedRoute>
          }
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
