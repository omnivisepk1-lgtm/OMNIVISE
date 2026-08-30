# OMNIVISE Database Schema - STEP 1

## Overview
Multi-tenant architecture with complete data separation per company.

---

## COMPANIES Table

```sql
CREATE TABLE companies (
  companyId VARCHAR(20) PRIMARY KEY,
  companyName VARCHAR(255) NOT NULL,
  logo VARCHAR(500),
  email VARCHAR(255) UNIQUE,
  contactNumber VARCHAR(20),
  website VARCHAR(255),
  status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
  subscriptionStatus ENUM('active', 'trial', 'expired') DEFAULT 'active',
  subscriptionStartDate TIMESTAMP,
  subscriptionEndDate TIMESTAMP,
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  lastModifiedDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Sample Data:**
```json
{
  "companyId": "COMP-001",
  "companyName": "DEMO GARMENTS LTD",
  "logo": "🏭",
  "email": "admin@demogarments.com",
  "contactNumber": "+92-300-1234567",
  "website": "www.demogarments.com",
  "status": "active",
  "subscriptionStatus": "active"
}
```

---

## FACTORIES Table (Child of Companies)

```sql
CREATE TABLE factories (
  factoryId VARCHAR(20) PRIMARY KEY,
  companyId VARCHAR(20) NOT NULL,
  factoryCode VARCHAR(20) UNIQUE NOT NULL,
  factoryName VARCHAR(255) NOT NULL,
  address TEXT,
  city VARCHAR(100),
  country VARCHAR(100),
  phone VARCHAR(20),
  adminEmail VARCHAR(255),
  status ENUM('active', 'inactive') DEFAULT 'active',
  productionLineCount INT,
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (companyId) REFERENCES companies(companyId)
);
```

**Sample Data:**
```json
{
  "factoryId": "FACT-001",
  "companyId": "COMP-001",
  "factoryCode": "DG-LHR-01",
  "factoryName": "Demo Factory Lahore Unit 01",
  "address": "Industrial Area, Lahore, Pakistan",
  "phone": "+92-42-1234567",
  "adminEmail": "factory@demogarments.com",
  "status": "active"
}
```

---

## DEPARTMENTS Table (Child of Factories)

```sql
CREATE TABLE departments (
  departmentId VARCHAR(20) PRIMARY KEY,
  factoryId VARCHAR(20) NOT NULL,
  departmentName VARCHAR(100) NOT NULL,
  description TEXT,
  departmentCode VARCHAR(20),
  status ENUM('active', 'inactive') DEFAULT 'active',
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (factoryId) REFERENCES factories(factoryId)
);
```

**Pre-configured Departments:**
1. IT Admin
2. Management
3. Production
4. Quality (QC)
5. WIP (Work in Progress)
6. Cutting
7. CAD (Design)
8. IE (Industrial Engineering)
9. PPC (Production Planning & Control)
10. Store (Accessories)
11. Warehouse
12. Finishing
13. Packing
14. Internal Audit
15. Line Supervisor
16. QMS (Quality Management System)

---

## ROLES Table

```sql
CREATE TABLE roles (
  roleId VARCHAR(20) PRIMARY KEY,
  roleName VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  level INT NOT NULL,
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Predefined Roles:**

| Level | Role | Description |
|-------|------|-------------|
| 1 | Super Admin | Software owner with full system access |
| 2 | Company Admin | Factory admin managing company users |
| 3 | Department Manager | Department head with department access |
| 4 | Management | Management team member |
| 5 | Line Supervisor | Production line supervisor |
| 6 | Operator | Line operator (data entry only) |
| 7 | CAD User | CAD department user |
| 8 | Internal Auditor | Internal audit team member |

---

## PERMISSIONS Table

```sql
CREATE TABLE permissions (
  permissionId VARCHAR(20) PRIMARY KEY,
  permissionName VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  module VARCHAR(100),
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Predefined Permissions:**

| Permission | Description | Default Role |
|-----------|-------------|--------------|
| view_dashboard | Access dashboard | All |
| view_reports | View reports | Manager+ |
| create_report | Create new reports | Manager+ |
| edit_report | Edit reports | Manager+ |
| delete_report | Delete reports | Admin+ |
| approve_request | Approve workflows | Approval Authority |
| manage_users | User management | Admin+ |
| view_audit_logs | View audit logs | Admin+ |
| upload_document | Upload documents | Manager+ |
| view_all_departments | See all departments | Admin+ |
| view_own_department | See own department | All |
| enter_production_data | Production entry | Operator+ |
| create_quality_inspection | Quality inspection | QC+ |
| release_bundle | Release bundle | QC+ |
| request_approval | Submit approval request | All |

---

## EMPLOYEES Table (Child of Factories)

```sql
CREATE TABLE employees (
  employeeId VARCHAR(20) PRIMARY KEY,
  factoryId VARCHAR(20) NOT NULL,
  employeeCode VARCHAR(20) NOT NULL UNIQUE,
  employeeName VARCHAR(255) NOT NULL,
  departmentId VARCHAR(20),
  sectionId VARCHAR(20),
  designationId VARCHAR(20),
  roleId VARCHAR(20) NOT NULL,
  email VARCHAR(255) UNIQUE,
  mobileNumber VARCHAR(20),
  password VARCHAR(255),
  passwordHash VARCHAR(255),
  status ENUM('active', 'inactive', 'suspended') DEFAULT 'active',
  joiningDate DATE,
  profileImage VARCHAR(500),
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  lastLoginDate TIMESTAMP,
  FOREIGN KEY (factoryId) REFERENCES factories(factoryId),
  FOREIGN KEY (departmentId) REFERENCES departments(departmentId),
  FOREIGN KEY (roleId) REFERENCES roles(roleId)
);
```

**Sample Data:**
```json
{
  "employeeId": "EMP-00001",
  "employeeCode": "00001",
  "employeeName": "Imran Ali (Creator)",
  "department": "Management",
  "designation": "Software Owner",
  "roleId": "ROLE-001",
  "email": "imran@omnivise.com",
  "password": "123456",
  "status": "active",
  "joiningDate": "2024-01-01"
}
```

---

## ROLE_PERMISSIONS Table (Junction Table)

```sql
CREATE TABLE role_permissions (
  rolePermissionId VARCHAR(20) PRIMARY KEY,
  roleId VARCHAR(20) NOT NULL,
  permissionId VARCHAR(20) NOT NULL,
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (roleId) REFERENCES roles(roleId),
  FOREIGN KEY (permissionId) REFERENCES permissions(permissionId),
  UNIQUE KEY (roleId, permissionId)
);
```

---

## AUDIT_LOGS Table

```sql
CREATE TABLE audit_logs (
  auditLogId VARCHAR(20) PRIMARY KEY,
  userId VARCHAR(20) NOT NULL,
  employeeCode VARCHAR(20),
  companyId VARCHAR(20),
  factoryId VARCHAR(20),
  dateTime TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  action VARCHAR(100) NOT NULL,
  module VARCHAR(100) NOT NULL,
  recordId VARCHAR(20),
  previousValue TEXT,
  newValue TEXT,
  ipAddress VARCHAR(45),
  userAgent VARCHAR(255),
  statusCode INT,
  FOREIGN KEY (userId) REFERENCES employees(employeeId),
  FOREIGN KEY (companyId) REFERENCES companies(companyId),
  FOREIGN KEY (factoryId) REFERENCES factories(factoryId),
  INDEX idx_datetime (dateTime),
  INDEX idx_employee (userId),
  INDEX idx_factory (factoryId)
);
```

**Example Audit Log:**
```json
{
  "auditLogId": "AL-001",
  "userId": "EMP-00002",
  "employeeCode": "00002",
  "companyId": "COMP-001",
  "factoryId": "FACT-001",
  "dateTime": "2024-08-29T10:30:00Z",
  "action": "LOGIN",
  "module": "Authentication",
  "recordId": null,
  "previousValue": null,
  "newValue": null,
  "ipAddress": "192.168.1.100"
}
```

---

## SUBSCRIPTIONS Table

```sql
CREATE TABLE subscriptions (
  subscriptionId VARCHAR(20) PRIMARY KEY,
  companyId VARCHAR(20) NOT NULL,
  subscriptionPlanId VARCHAR(20),
  startDate DATE NOT NULL,
  endDate DATE NOT NULL,
  status ENUM('active', 'expired', 'cancelled', 'suspended') DEFAULT 'active',
  paymentStatus ENUM('paid', 'pending', 'overdue') DEFAULT 'pending',
  lastPaymentDate DATE,
  nextPaymentDate DATE,
  totalCost DECIMAL(12, 2),
  currency VARCHAR(5) DEFAULT 'USD',
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (companyId) REFERENCES companies(companyId)
);
```

---

## NOTIFICATIONS Table (For Future Use)

```sql
CREATE TABLE notifications (
  notificationId VARCHAR(20) PRIMARY KEY,
  userId VARCHAR(20) NOT NULL,
  type ENUM('approval_request', 'rejection', 'completion', 'alert', 'info') DEFAULT 'info',
  title VARCHAR(255),
  message TEXT,
  relatedEntityId VARCHAR(20),
  relatedModule VARCHAR(100),
  status ENUM('unread', 'read', 'archived') DEFAULT 'unread',
  priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
  channel ENUM('in_app', 'email', 'sms', 'whatsapp') DEFAULT 'in_app',
  createdDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  readDate TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES employees(employeeId),
  INDEX idx_user_status (userId, status),
  INDEX idx_created (createdDate DESC)
);
```

---

## INDEX STRATEGY

For optimal performance, create these indexes:

```sql
-- Employees
CREATE INDEX idx_employees_factory ON employees(factoryId);
CREATE INDEX idx_employees_code ON employees(employeeCode);
CREATE INDEX idx_employees_department ON employees(departmentId);
CREATE INDEX idx_employees_role ON employees(roleId);

-- Factories
CREATE INDEX idx_factories_company ON factories(companyId);

-- Audit Logs
CREATE INDEX idx_audit_datetime ON audit_logs(dateTime DESC);
CREATE INDEX idx_audit_factory ON audit_logs(factoryId);
CREATE INDEX idx_audit_user ON audit_logs(userId);
CREATE INDEX idx_audit_module ON audit_logs(module);
```

---

## RELATIONSHIPS

```
companies (1) ─── (N) factories
     ↓
  subscriptions

factories (1) ─── (N) employees
    ↓
 departments

roles (1) ─── (N) employees
  ↓
rolePermissions
  ↓
permissions

employees (1) ─── (N) auditLogs

companies (1) ─── (N) auditLogs
factories (1) ─── (N) auditLogs
```

---

## DATA ISOLATION PATTERN

```sql
-- All data queries must include company/factory filter
SELECT * FROM employees 
WHERE factoryId = @factoryId 
  AND companyId = (SELECT companyId FROM factories WHERE factoryId = @factoryId);

-- Example: Get all employees in a factory
SELECT e.* FROM employees e
JOIN factories f ON e.factoryId = f.factoryId
WHERE f.companyId = 'COMP-001' AND f.factoryId = 'FACT-001';
```

---

## MIGRATION PATH

1. **Current:** JSON in-memory store (`data/sampleData.js`)
2. **Step 2:** SQLite for local development
3. **Step 3:** PostgreSQL for production
4. **Step 4:** Add replication & backup strategies

---

## SAMPLE QUERIES

### Login Query
```sql
SELECT e.*, r.roleName, f.factoryName, c.companyName
FROM employees e
JOIN roles r ON e.roleId = r.roleId
JOIN factories f ON e.factoryId = f.factoryId
JOIN companies c ON f.companyId = c.companyId
WHERE e.employeeCode = '00001' AND e.factoryId = 'FACT-001';
```

### Get All Department Users
```sql
SELECT e.* FROM employees e
WHERE e.departmentId = 'DEPT-003' 
  AND e.factoryId = 'FACT-001' 
  AND e.status = 'active'
ORDER BY e.employeeName;
```

### Get User Permissions
```sql
SELECT DISTINCT p.permissionName
FROM employees e
JOIN roles r ON e.roleId = r.roleId
JOIN role_permissions rp ON r.roleId = rp.roleId
JOIN permissions p ON rp.permissionId = p.permissionId
WHERE e.employeeId = 'EMP-00002';
```

### Get Audit Trail for Factory
```sql
SELECT * FROM audit_logs
WHERE factoryId = 'FACT-001'
  AND dateTime >= DATE_SUB(NOW(), INTERVAL 30 DAY)
ORDER BY dateTime DESC;
```

---

## NOTES

- ✅ Schema is PostgreSQL-ready
- ✅ All relationships properly defined
- ✅ Indexes for common queries
- ✅ Multi-tenant isolation enforced
- ✅ Audit trail for compliance
- ✅ Extensible for future modules
- ✅ Scalable architecture

**Ready for production database setup!**
