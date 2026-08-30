# 🌐 OMNIVISE - Garment Digital Reporting & Follow-up System

## **STEP 1: Authentication & Foundation Setup** ✅ COMPLETE

**Version:** 1.0.0  
**Created by:** Imran Ali  
**Tagline:** "See Everything. Understand Follow and Record Everything. Quick Response"

---

## 📋 PROJECT OVERVIEW

OMNIVISE is a professional, scalable, multi-tenant SaaS application designed specifically for garment manufacturing factories. The application enables:

- **Real-time reporting** across all departments
- **Role-based access control** with granular permissions
- **Multi-tenant architecture** ensuring complete data separation
- **Professional dashboards** for different user roles
- **Audit trails** for compliance and tracking
- **Quality Management System (QMS)** readiness

---

## 🚀 QUICK START

### Prerequisites
- Node.js 16+ (already installed in Codespaces)
- npm 8+ (already installed)
- Modern web browser

### Installation & Setup

```bash
# Navigate to project directory
cd /workspaces/codespaces-react

# Install dependencies (already done)
npm install

# Run the development environment (both frontend & backend)
npm run dev

# Or run separately:
# Terminal 1 - Frontend (React + Vite)
npm start

# Terminal 2 - Backend (Express Server)
npm run server
```

### Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **API Health Check:** http://localhost:5000/api/health

---

## 📊 PROJECT STRUCTURE

```
omnivise/
├── server/
│   └── index.js                 # Express server & API endpoints
├── data/
│   └── sampleData.js            # Demo data & sample employees
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx   # Route protection wrapper
│   ├── context/
│   │   └── authStore.js         # Zustand authentication store
│   ├── pages/
│   │   ├── Login.jsx            # Login page with animations
│   │   ├── OwnerDashboard.jsx   # Super Admin dashboard
│   │   ├── FactoryDashboard.jsx # Company Admin dashboard
│   │   └── DepartmentDashboard.jsx  # Department-specific portal
│   ├── styles/
│   │   ├── Login.css            # Login page styles
│   │   └── Dashboard.css        # Dashboard styles
│   ├── App.jsx                  # Main app with routing
│   └── index.jsx                # React entry point
├── package.json                 # Project dependencies
└── vite.config.js              # Vite configuration
```

---

## 🔐 AUTHENTICATION

### Sample Login Credentials

| Role | Employee Code | Password | Department |
|------|-------|----------|------------|
| **Software Owner** | `00001` | `123456` | Management |
| **Factory Admin** | `00002` | `123456` | Management |
| **Production Mgr** | `00003` | `123456` | Production |
| **Quality Mgr** | `00004` | `123456` | Quality |
| **WIP Manager** | `00005` | `123456` | WIP |
| **Cutting Manager** | `00006` | `123456` | Cutting |
| **Line Supervisor** | `00101` | `123456` | Production |
| **Operator** | `00102` | `123456` | Production |

**Demo Company:** DEMO GARMENTS LTD  
**Demo Factory:** Demo Factory Lahore Unit 01  
**Factory Code:** DG-LHR-01

---

## 🏗️ DATABASE ARCHITECTURE (STEP 1 FOUNDATION)

### Tables/Collections

1. **companies**
   - companyId, companyName, logo, email, contactNumber, website, status, subscriptionStatus

2. **factories** (nested in companies)
   - factoryId, factoryCode, factoryName, address, phone, adminEmail, status

3. **employees** (nested in factories)
   - employeeId, employeeCode, employeeName, department, designation, roleId, email, password, status, joiningDate

4. **roles**
   - roleId, roleName, description, level

5. **permissions**
   - permissionId, permissionName

6. **rolePermissions**
   - Mapping of roles to permissions

7. **auditLogs**
   - Complete audit trail for compliance

---

## 👥 USER ROLES & PERMISSIONS (STEP 1)

### Role Hierarchy

**Level 1: Super Admin**
- Access: Full system
- Dashboard: Owner Dashboard
- Permissions: All

**Level 2: Company Admin**
- Access: Assigned company & factories only
- Dashboard: Factory Dashboard
- Permissions: Employee management, user administration, reports

**Level 3: Department Manager**
- Access: Department & reports only
- Dashboard: Department Portal
- Permissions: Department-specific functions

**Level 4: Management**
- Access: Reports & approval functions
- Permissions: Limited to their authorization level

**Level 5: Line Supervisor**
- Access: Their production line only
- Dashboard: Production Dashboard (simplified)
- Permissions: Production entry, shift reports

**Level 6: Operator**
- Access: Production entry only
- Dashboard: Minimal interface (login → direct to entry form)
- Permissions: Enter production data

---

## 🎨 UI/UX FEATURES (IMPLEMENTED IN STEP 1)

### Pages Created

1. **Login Page** (`/login`)
   - Professional industrial design
   - 3D animated background (cotton → production → garment flow)
   - Company branding support
   - Demo credentials displayed
   - Remember employee code option
   - Responsive mobile design

2. **Owner Dashboard** (`/owner-dashboard`)
   - Super Admin only
   - System overview (companies, factories, users, subscriptions)
   - System management menu
   - Recent activity log
   - Navigation: Companies, Factories, Users, Roles, Settings, Audit Logs

3. **Factory Dashboard** (`/factory-dashboard`)
   - Company Admin portal
   - KPI cards (employees, active users, departments, lines)
   - Production/Quality/Efficiency quick stats
   - Department cards grid (8+ departments)
   - Factory management menu
   - Click to enter each department portal

4. **Department Dashboard** (`/department-dashboard`)
   - Department-specific portal (Production, Quality, WIP, Cutting, etc.)
   - Department functions menu
   - Coming soon features preview
   - Real-time data entry placeholder

---

## 🔌 API ENDPOINTS (STEP 1)

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Factory Data
- `GET /api/factories/:factoryId/dashboard` - Dashboard data
- `GET /api/companies/:companyId/factories` - List factories

### Employee Data
- `GET /api/employees/:employeeId` - Get employee details

### Admin
- `GET /api/roles` - List all roles
- `GET /api/audit-logs` - Get audit logs
- `POST /api/audit-logs` - Create audit log entry

### Health
- `GET /api/health` - Server health check

---

## 🎯 ROLE-BASED NAVIGATION

### After Login, Users See:

**Super Admin (00001)**
- ✅ Owner Dashboard with system-wide KPIs
- ✅ Company management menu
- ✅ Full system access

**Factory Admin (00002)**
- ✅ Factory Dashboard with factory KPIs
- ✅ Department cards for all departments
- ✅ Employee management
- ✅ Can click any department to view portal

**Department Managers (00003-00006, 00101)**
- ✅ Department-specific portal
- ✅ Department functions menu
- ✅ Can create reports/entries
- ✅ Cannot access other departments

**Operators (00102)**
- ✅ Simple operator interface
- ✅ Only production entry form (coming in next step)
- ✅ Minimal navigation

---

## 📁 SAMPLE DATA INCLUDED

### Demo Company & Factory
```javascript
Company: DEMO GARMENTS LTD
Factory: Demo Factory Lahore Unit 01 (DG-LHR-01)
Departments: 16 pre-configured
  - Production, Quality, WIP, Cutting, Finishing
  - CAD, Store, Warehouse, Packing, IE, PPC
  - IT Admin, Management, Internal Audit, QMS
```

### Sample Employees
- 6 department managers
- 1 line supervisor
- 1 operator
- All with demo credentials

---

## 🔧 TECHNOLOGY STACK

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite |
| **Routing** | React Router v6 |
| **State Management** | Zustand |
| **HTTP Client** | Axios |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **Backend** | Node.js + Express |
| **Authentication** | JWT (JSON Web Tokens) |
| **Security** | CORS, bcryptjs (ready for password hashing) |
| **Database Ready** | PostgreSQL (schema ready for migration) |

---

## 🚦 IMPLEMENTED FEATURES (STEP 1 COMPLETE)

✅ Multi-tenant architecture foundation  
✅ Role-based access control system  
✅ Professional login page with animations  
✅ Three-tier dashboard system (Owner, Factory, Department)  
✅ JWT authentication  
✅ Secure token storage  
✅ Protected routes  
✅ Responsive mobile design  
✅ Sample data with realistic employees  
✅ Audit log structure  
✅ Department-based navigation  
✅ Professional UI with gradients & animations  
✅ Company branding support  

---

## ⏳ UPCOMING STEPS (2-24)

**STEP 2:** Company onboarding & welcome portal  
**STEP 3:** Factory admin user management (add department admins)  
**STEP 4:** Employee master & CSV import  
**STEP 5-15:** Department-specific portals with data entry  
**STEP 16:** Real-time hourly reporting  
**STEP 17:** Approval workflow system  
**STEP 18:** Bundle movement tracking  
**STEP 19:** QMS/Compliance module  
**STEP 20:** WhatsApp/Email notifications  
**STEP 21:** Advanced analytics & charts  
**STEP 22:** Mobile app optimization  
**STEP 23:** Document management system  
**STEP 24:** Production integration & finalization  

---

## 🧪 TESTING THE APPLICATION

### Test Login Flow

1. Open http://localhost:3000
2. Use any demo credentials from the table above
3. You'll be redirected to appropriate dashboard based on role
4. Try different roles to see role-based UI changes
5. Click Logout to return to login page

### Test Data Persistence

- Token is stored in localStorage
- Refresh the page - you stay logged in
- Clear localStorage or use Private/Incognito mode to start fresh

### Test Mobile Responsiveness

- Open browser dev tools (F12)
- Toggle device toolbar (Ctrl+Shift+M)
- Test on different screen sizes
- All pages are responsive and touch-friendly

---

## 🔒 SECURITY FEATURES (STEP 1)

✅ JWT tokens with 24-hour expiration  
✅ Protected API endpoints with token verification  
✅ Protected React routes (ProtectedRoute wrapper)  
✅ CORS enabled for frontend-backend communication  
✅ No sensitive data in localStorage (only token)  
✅ Password validation structure ready  
✅ Audit logging for all actions  
✅ Employee code uniqueness within factory  

---

## 🐛 TROUBLESHOOTING

### Port 5000 Already in Use
```bash
# Kill the process on port 5000
lsof -ti:5000 | xargs kill -9
# Or use a different port
PORT=5001 npm run server
```

### Port 3000 Already in Use
```bash
# Kill the process on port 3000
lsof -ti:3000 | xargs kill -9
# Or use a different port in vite.config.js
```

### Cannot Login
- Check if backend is running (`npm run server`)
- Check if ports 3000 and 5000 are accessible
- Check browser console for error messages
- Try with demo credentials: 00001 / 123456

### CORS Errors
- Ensure backend is running on port 5000
- Check CORS configuration in server/index.js
- Verify frontend is accessing http://localhost:5000/api

---

## 📚 DOCUMENTATION

- **Frontend Components:** See JSDoc comments in component files
- **API Documentation:** Inline comments in server/index.js
- **Data Structure:** See data/sampleData.js for full schema
- **CSS Styling:** Modular CSS files in src/styles/

---

## 🎓 LEARNING RESOURCES

This project demonstrates:
- React Router for multi-page SPA routing
- Zustand for lightweight state management
- JWT-based authentication flow
- Express.js backend with REST API
- Protected routes and role-based access
- Responsive CSS design with Flexbox/Grid
- Animation libraries (Framer Motion)
- Multi-tenant data architecture patterns

---

## 📞 NEXT STEPS

Once you confirm this STEP 1 foundation is working:

1. **Verify all credentials work** - Test login with different roles
2. **Check responsive design** - Test on mobile/tablet
3. **Review the code structure** - Understand the folder organization
4. **Provide feedback** - Any changes before moving to STEP 2?

Then I'll provide:
- **STEP 2 prompt:** Company onboarding & welcome portal
- **Database migration guide** (from JSON → PostgreSQL)
- **Advanced features planning** for later steps

---

## 🚀 TO START THE APPLICATION

```bash
# Terminal 1: Start both frontend & backend together
npm run dev

# Or Terminal 1 & 2 separately:
# Terminal 1
npm start

# Terminal 2
npm run server

# Open browser to http://localhost:3000
# Login with: 00001 / 123456
```

---

**OMNIVISE v1.0.0 - Professional Garment Industry Solution** ✅

Created by Imran Ali  
Ready for STEP 2: Company Onboarding Portal
