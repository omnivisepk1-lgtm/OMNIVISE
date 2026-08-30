import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcryptjs from 'bcryptjs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Import sample data
import { sampleData } from '../data/sampleData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'omnivise_secret_key_change_in_production';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store (use database in production)
let database = JSON.parse(JSON.stringify(sampleData));

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OMNIVISE server is running', timestamp: new Date() });
});

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
  try {
    const { employeeCode, password } = req.body;

    if (!employeeCode || !password) {
      return res.status(400).json({ error: 'Employee code and password required' });
    }

    // Find employee across all companies
    let user = null;
    let company = null;
    let factory = null;

    for (const comp of database.companies) {
      for (const fact of comp.factories) {
        const emp = fact.employees.find(e => e.employeeCode === employeeCode);
        if (emp) {
          user = emp;
          company = comp;
          factory = fact;
          break;
        }
      }
      if (user) break;
    }

    if (!user) {
      return res.status(401).json({ error: 'Invalid employee code or password' });
    }

    if (user.status !== 'active') {
      return res.status(401).json({ error: 'User account is inactive' });
    }

    // Simple password check (in production, use proper bcrypt comparison)
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid employee code or password' });
    }

    // Get role and permissions
    const role = database.roles.find(r => r.roleId === user.roleId);
    const rolePermissions = database.rolePermissions
      .filter(rp => rp.roleId === user.roleId)
      .map(rp => {
        const perm = database.permissions.find(p => p.permissionId === rp.permissionId);
        return perm.permissionName;
      });

    // Create JWT token
    const token = jwt.sign(
      {
        userId: user.employeeId,
        employeeCode: user.employeeCode,
        employeeName: user.employeeName,
        companyId: company.companyId,
        companyName: company.companyName,
        factoryId: factory.factoryId,
        factoryName: factory.factoryName,
        departmentId: user.departmentId,
        department: user.department,
        roleId: user.roleId,
        roleName: role.roleName,
        permissions: rolePermissions,
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        userId: user.employeeId,
        employeeCode: user.employeeCode,
        employeeName: user.employeeName,
        department: user.department,
        designation: user.designation,
        roleId: user.roleId,
        roleName: role.roleName,
      },
      company: {
        companyId: company.companyId,
        companyName: company.companyName,
        logo: company.logo,
      },
      factory: {
        factoryId: factory.factoryId,
        factoryName: factory.factoryName,
        factoryCode: factory.factoryCode,
      },
      permissions: rolePermissions,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Verify token middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Get company factories
app.get('/api/companies/:companyId/factories', verifyToken, (req, res) => {
  const company = database.companies.find(c => c.companyId === req.params.companyId);
  if (!company) {
    return res.status(404).json({ error: 'Company not found' });
  }
  res.json(company.factories);
});

// Get factory dashboard data
app.get('/api/factories/:factoryId/dashboard', verifyToken, (req, res) => {
  const factory = database.companies
    .flatMap(c => c.factories)
    .find(f => f.factoryId === req.params.factoryId);

  if (!factory) {
    return res.status(404).json({ error: 'Factory not found' });
  }

  res.json({
    factoryName: factory.factoryName,
    factoryCode: factory.factoryCode,
    totalEmployees: factory.employees.length,
    activeUsers: factory.employees.filter(e => e.status === 'active').length,
    departments: [...new Set(factory.employees.map(e => e.department))],
    productionStatus: {
      today: 8500,
      target: 10000,
      achievement: 85,
    },
    qualityStatus: {
      dhusToday: 45,
      dhusTarget: 20,
      passRate: 95.5,
    },
    efficiency: {
      current: 92.3,
      target: 100,
    },
    departmentStats: [
      { name: 'Production', users: 45, status: 'active' },
      { name: 'Quality', users: 12, status: 'active' },
      { name: 'WIP', users: 8, status: 'active' },
      { name: 'Cutting', users: 15, status: 'active' },
      { name: 'Finishing', users: 18, status: 'active' },
      { name: 'Packing', users: 10, status: 'active' },
    ],
  });
});

// Get employee by ID
app.get('/api/employees/:employeeId', verifyToken, (req, res) => {
  const employee = database.companies
    .flatMap(c => c.factories)
    .flatMap(f => f.employees)
    .find(e => e.employeeId === req.params.employeeId);

  if (!employee) {
    return res.status(404).json({ error: 'Employee not found' });
  }

  res.json(employee);
});

// Get all roles
app.get('/api/roles', verifyToken, (req, res) => {
  res.json(database.roles);
});

// Get audit logs
app.get('/api/audit-logs', verifyToken, (req, res) => {
  const logs = database.auditLogs.slice(-50); // Last 50 logs
  res.json(logs);
});

// Create audit log entry
app.post('/api/audit-logs', verifyToken, (req, res) => {
  const { action, module, recordId, previousValue, newValue } = req.body;

  const logEntry = {
    auditLogId: `AL-${Date.now()}`,
    userId: req.user.userId,
    employeeCode: req.user.employeeCode,
    companyId: req.user.companyId,
    factoryId: req.user.factoryId,
    dateTime: new Date().toISOString(),
    action,
    module,
    recordId,
    previousValue,
    newValue,
    ipAddress: req.ip,
  };

  database.auditLogs.push(logEntry);
  res.json(logEntry);
});

// Logout endpoint
app.post('/api/auth/logout', verifyToken, (req, res) => {
  // In production, invalidate token in a blacklist
  res.json({ message: 'Logged out successfully' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 OMNIVISE Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
});
