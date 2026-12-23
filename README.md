# EMS Pro — Full-Stack Employee Management System 👨‍💼🚀

EMS Pro is a modern, full-stack, enterprise-grade Employee Management System built with **Spring Boot 3.2.4 (Java 17)** and **React 18 (Vite)** with MySQL. It combines the declarative power of **Spring Data JPA** for entity persistence and CRUD operations with high-performance **Spring JDBC (JdbcTemplate)** for advanced parameterized search, multi-criteria filtering, and aggregated executive analytics.

---

## 📸 Sample Preview Images

> Sample UI previews illustrating the main screens of **EMS Portal**.

### Admin Login Page
![Admin Login Page](screenshots/login-page.png)

### Executive Dashboard
![EMS Portal Dashboard](screenshots/dashboard.png)

### Employee Directory
![Employee Directory](screenshots/employee-directory.png)

---

## 🔐 Admin Login (Demo)

A simple client-side Admin Login page protects all dashboard routes so the app opens on the login screen first:

- **Username:** `admin`
- **Password:** `12345`
- **Session:** Saved in browser `localStorage` until you click **Logout** (available in both the top navbar and sidebar footer).

> **Note:** This is a simple demo login designed for a first/college project. For a real production app, authentication should be handled on the backend with Spring Security and hashed passwords.

---

## 🌟 Key Features

### 🏢 Backend Architecture
- **Dual Persistence Strategy (JPA + JDBC)**:
  - **Spring Data JPA**: Standard CRUD operations (`save`, `findById`, `findAll`, `deleteById`) on the `employeess` table.
  - **Spring JDBC (`JdbcTemplate`)**: Direct SQL queries using a custom `RowMapper`, parameterized `LIKE` searches (preventing SQL injection), departmental filters, status filters, and SQL aggregates (`COUNT`, `SUM`, `AVG`, `GROUP BY`).
- **Rich Employee Model**:
  - Personal info (Name, Gender, DOB, Address, City, State)
  - Contact info (Email, 10-digit Phone, Emergency Contact Person & Phone)
  - Corporate details (Auto-generated unique `employeeCode` e.g. `EMP001`, Department, Designation, Employment Type, Date of Joining, Reporting Manager, Status: `ACTIVE`, `ON_LEAVE`, `RESIGNED`)
  - Compensation & Career (Monthly Salary, Annual Bonus, Experience Years, Previous Company & Role, Highest Qualification, Core Skills)
  - Audit Timestamps (`createdAt`, `updatedAt`)
- **Jakarta Bean Validation**:
  - `@NotBlank`, `@Email`, `@Pattern` for 10-digit mobile numbers, `@DecimalMin` for non-negative salary and experience.
- **Robust Exception Handling (`@RestControllerAdvice`)**:
  - Validation failures return structured HTTP 400 with a map of field-level errors.
  - Duplicate email registrations return HTTP 409 Conflict.
  - Not found requests return clean HTTP 404 responses.
- **Automated Data Seeding (`CommandLineRunner`)**:
  - Automatically seeds 10 realistic sample employees across multiple departments if the table is empty.

### 💻 Frontend Admin Dashboard
- **Simple Admin Login (Route `/login`)**:
  - Clean login screen with username (`admin`) and password (`12345`), show/hide password toggle, inline error alerts, and Logout button in the sidebar and top navbar.
- **Modern Responsive Dashboard (React 18 + Vite)**:
  - **Sidebar & Topbar Layout**: Collapsible mobile sidebar, "EMS Pro" branding, live API status indicator, and admin profile badge.
  - **Executive Analytics (Route `/`)**: 6 KPI stat cards (Total Headcount, Active Personnel, On Leave, Monthly Payroll in ₹, Average Salary in ₹, Average Experience), Recharts Bar Chart (Employees per Department), Recharts Donut Chart (Status distribution), and Recently Onboarded Employees table.
  - **Employee Directory (Route `/employees`)**: Modern table with avatar initials, department badge dots, formatted Indian Rupee salaries (`₹1,25,000`), formatted dates (`15 Mar 2021`), real-time search box, department and status dropdown filters, 7-criteria sorting, client-side pagination (10 per page), and empty state handling.
  - **Add / Edit Employee Form (Routes `/add-employee`, `/edit-employee/:id`, `/update-employee/:id`)**: Multi-section layout (Personal Info, Contact Info, Job Info, Salary & Experience, Education & Skills, Emergency Contact) with dropdowns, client-side checks, backend field error mapping, and inline error highlights.
  - **Profile Details Page (Route `/employee/:id`)**: Comprehensive profile card with grouped sections, skill tags, and quick Edit / Back buttons.
  - **Delete Confirmation Modal & Custom Toast Notifications**: Pure React accessible modal and auto-dismissing toast notifications for create, update, and delete actions without external toast libraries.
  - **Friendly Server Down Alert**: Graceful error UI if the backend API is unreachable.

---

## 🛠️ Technology Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Backend Language** | Java 17 | OOP (encapsulation, interfaces, inheritance, collections, exception handling) |
| **Backend Framework**| Spring Boot 3.2.4 | Spring Web MVC, Spring Data JPA, Spring JDBC, Spring Validation |
| **Build Tool** | Apache Maven 3.9.5 | Maven Wrapper (`mvnw` / `mvnw.cmd`) |
| **Database** | MySQL 8.x | Dialect `org.hibernate.dialect.MySQL8Dialect`, schema update `ddl-auto=update` |
| **Data Access** | JPA & JDBC | `JpaRepository` for CRUD + `JdbcTemplate` with custom `RowMapper` for queries |
| **Frontend Framework**| React 18 (Vite 5) | Plain JavaScript (JSX), Functional Components, React Hooks (`useState`, `useEffect`, `useMemo`) |
| **Routing** | React Router DOM 6 | Single-Page Application (SPA) client routing |
| **HTTP Client** | Axios | REST API integration with `http://localhost:8080/api/emp` |
| **UI & Styling** | Semantic HTML5 & CSS3 | Custom CSS variables (`variables.css`), CSS Grid, Flexbox, Media queries; Bootstrap for grid only |
| **Icons & Charts** | Bootstrap Icons, Recharts | Responsive SVG charts (`BarChart`, `PieChart`) and icon toolkit |
| **Tools** | Git, Postman | REST API testing and version control |

---

## 📁 Project Structure

```
ems/
├── .gitignore                                 (Ignores node_modules, target, .idea, local DB password)
├── README.md                                  (Comprehensive project documentation)
├── screenshots/                               (Sample preview images for GitHub README)
│   ├── login-page.png
│   ├── dashboard.png
│   └── employee-directory.png
├── ems-backend/
│   └── ems-backend/
│       ├── pom.xml                            (Maven configuration with spring-boot-starter-validation)
│       ├── mvnw / mvnw.cmd / .mvn\            (Maven wrapper executables)
│       └── src\
│           ├── main\
│           │   ├── java\com\employeesystem\emsbackend\
│           │   │   ├── EmsBackendApplication.java
│           │   │   ├── config\
│           │   │   │   └── DataSeeder.java            (Seeds 10 sample employees if DB empty)
│           │   │   ├── controller\
│           │   │   │   └── EmployeeController.java    (REST API endpoints under /api/emp)
│           │   │   ├── dto\
│           │   │   │   ├── EmployeeStatsDto.java      (Dashboard metrics DTO)
│           │   │   │   └── DepartmentStatDto.java     (Department aggregation DTO)
│           │   │   ├── entity\
│           │   │   │   ├── Employee.java              (JPA Entity for "employeess" table)
│           │   │   │   └── LogInEmployee.java         (JPA Entity for login records)
│           │   │   ├── exception\
│           │   │   │   ├── ResourceNotFoundException.java (HTTP 404)
│           │   │   │   ├── ProductNotFoundException.java  (HTTP 404 legacy compatibility)
│           │   │   │   ├── DuplicateEmailException.java   (HTTP 409)
│           │   │   │   └── GlobalExceptionHandler.java    (HTTP 400/404/409/500 JSON handler)
│           │   │   ├── repository\
│           │   │   │   ├── EmployeeRepository.java        (Spring Data JPA CRUD interface)
│           │   │   │   └── EmployeeJdbcRepository.java    (Spring JdbcTemplate search & stats)
│           │   │   └── service\
│           │   │       └── EmployeeService.java       (Business logic coordinating JPA & JDBC)
│           │   └── resources\
│           │       ├── application.properties.example (Safe MySQL config template)
│           │       └── application.properties         (Local only - ignored by Git)
│           └── test\java\com\employeesystem\emsbackend\
│               └── EmsBackendApplicationTests.java
└── ems-fullstack\
    ├── package.json                           (Dependencies: axios, react-router-dom, bootstrap-icons, recharts)
    ├── vite.config.js / index.html
    └── src\
        ├── main.jsx                           (App mounting with Bootstrap & Bootstrap Icons)
        ├── App.jsx                            (Layout shell + all route definitions)
        ├── component\
        │   ├── Sidebar.jsx                    (Collapsible navigation drawer)
        │   ├── Navbar.jsx                     (Top header with status pill and profile)
        │   ├── StatCard.jsx                   (KPI dashboard metric card)
        │   ├── StatusBadge.jsx                (Active / On Leave / Resigned pill)
        │   ├── EmployeeAvatar.jsx             (Initials avatar with auto-palette)
        │   ├── Pagination.jsx                 (Page controls with item counts)
        │   ├── ConfirmModal.jsx               (Delete confirmation dialog)
        │   ├── Toast.jsx                      (Custom auto-dismissing notifications)
        │   └── Loader.jsx                     (Animated loading spinner)
        ├── pages\
        │   ├── Login.jsx                      (Route /login: Simple Admin Login page)
        │   ├── Dashboard.jsx                  (Route /: Stat cards, charts, recent hires)
        │   ├── EmployeeList.jsx               (Route /employees: Directory with search & filters)
        │   ├── EmployeeForm.jsx               (Routes /add-employee & /edit-employee/:id)
        │   └── EmployeeDetails.jsx            (Route /employee/:id: Grouped profile view)
        ├── service\
        │   └── EmployeeService.js             (Axios API client with backward-compatible methods)
        ├── utils\
        │   └── formatters.js                  (Currency in ₹, dates in DD MMM YYYY, initials)
        └── style\
            ├── variables.css                  (Design tokens: colors, spacing, shadows, radii)
            ├── layout.css                     (App shell, sidebar, navbar, modal, toast, loader)
            ├── dashboard.css                  (Stats grid, Recharts wrappers, profile hero)
            ├── table.css                      (Modern data table, search toolbar, pagination)
            ├── employeeform.css               (Multi-section form grid, inputs, validation states)
            └── login.css                      (Admin login card and logout button styles)
```

---

## 📡 REST API Endpoint Reference

All endpoints are mapped to `/api/emp` and annotated with `@CrossOrigin(origins = "*")`.

| Method | Endpoint | Data Layer | Description | Status Code |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/emp` | Spring Data JPA | Fetch all employee records ordered by ID DESC | `200 OK` |
| `POST` | `/api/emp` | Spring Data JPA | Register a new employee with `@Valid` check and duplicate email check | `201 CREATED` |
| `GET` | `/api/emp/{id}` | Spring Data JPA | Fetch a single employee by primary key ID | `200 OK` / `404 Not Found` |
| `PUT` | `/api/emp/{id}` | Spring Data JPA | Update employee attributes with `@Valid` and conflict verification | `200 OK` / `400` / `409` |
| `DELETE`| `/api/emp/{id}` | Spring Data JPA | Permanently delete employee by ID | `200 OK` / `404 Not Found` |
| `GET` | `/api/emp/email-id/{mail}` | Spring Data JPA | Legacy endpoint to find employee by email | `200 OK` / `404 Not Found` |
| `GET` | `/api/emp/search?keyword=` | Spring JDBC (`JdbcTemplate`) | Parameterized `LIKE` search across name, email, code, designation, department | `200 OK` |
| `GET` | `/api/emp/department/{name}` | Spring JDBC (`JdbcTemplate`) | Filter employees belonging to a specific department | `200 OK` |
| `GET` | `/api/emp/status/{status}` | Spring JDBC (`JdbcTemplate`) | Filter employees by status (`ACTIVE`, `ON_LEAVE`, `RESIGNED`) | `200 OK` |
| `GET` | `/api/emp/stats` | Spring JDBC (`JdbcTemplate`) | Aggregated metrics: headcount, active/leave/resigned counts, payroll, avg salary, department breakdown | `200 OK` |

---

## 🗄️ Database Setup (MySQL)

1. Open your MySQL client (MySQL Workbench, MySQL Command Line Client, or phpMyAdmin).
2. Execute the database creation script:
```sql
CREATE DATABASE IF NOT EXISTS employee;
```
3. The application uses `spring.jpa.hibernate.ddl-auto=update`, which automatically creates and updates the `employeess` table schema upon backend startup.
4. Copy `ems-backend/ems-backend/src/main/resources/application.properties.example` to `application.properties` and set your own MySQL credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.jpa.hibernate.ddl-auto=update
```
*(Your local `application.properties` is listed in `.gitignore` so your password is never uploaded to GitHub.)*

---

## 🚀 Windows Run Steps

### Prerequisites
- **Java Development Kit (JDK 17 or higher)**
- **Node.js (v18+) & npm**
- **MySQL Server 8.x** running on `localhost:3306`

---

### Step 1: Start the Spring Boot Backend

Open PowerShell or Command Prompt in the backend project directory:

```powershell
cd ems-backend\ems-backend

# Compile and verify source code
.\mvnw clean compile

# Run the Spring Boot application
.\mvnw spring-boot:run
```

- Backend server starts on: **`http://localhost:8080`**
- On initial startup, `DataSeeder` automatically populates 10 realistic employee records if the table is empty.

---

### Step 2: Start the React Frontend

Open a new PowerShell or Command Prompt window in the frontend project directory:

```powershell
cd ems-fullstack

# Install dependencies (axios, react-router-dom, bootstrap-icons, recharts)
npm install

# Run the Vite development server
npm run dev
```

- Frontend development server starts on: **`http://localhost:5173`**
- Open your browser and navigate to **`http://localhost:5173`** to access EMS Pro.
- Sign in with **Username:** `admin` and **Password:** `12345`.

---

### Step 3: Production Builds & Quality Verification

You can verify that both backend and frontend build cleanly without warnings or errors:

```powershell
# 1. Backend Clean Compilation Test
cd ems-backend\ems-backend
.\mvnw clean compile

# 2. Frontend ESLint & Production Bundle Build
cd ems-fullstack
npm run lint
npm run build
```

---

## 🎓 College Project Explanation Notes

When presenting this project to your professor or viva examiner, highlight the following design patterns:
1. **Layered Architecture**: Clear separation of concerns between Controller (REST HTTP endpoints), Service (Business rules and transactions), and Repository (Data access).
2. **Dual Data Access Pattern**:
   - Why JPA? Object-Relational Mapping (ORM) speeds up standard CRUD development and handles lifecycle tracking.
   - Why JDBC? Direct SQL with `JdbcTemplate` provides optimal performance for heavy aggregations (`COUNT`, `SUM`, `AVG`, `GROUP BY`) and fine-grained `LIKE` searches without ORM cache overhead.
3. **Defense Against SQL Injection**: Search and filter queries use parameterized queries (`?`) rather than string concatenation.
4. **Data Integrity & Validations**: Jakarta Bean Validation enforces required fields, email format, 10-digit phone constraints, and non-negative salary values.
5. **RESTful Exception Handling**: Handled centrally via `@RestControllerAdvice`, returning uniform JSON error responses for HTTP 400, 404, 409, and 500 status codes.
6. **Modern Component-Driven UI**: Built with React 18 functional components, custom hooks, reusable components (`StatCard`, `StatusBadge`, `EmployeeAvatar`, `ConfirmModal`, `Toast`, `Pagination`), custom CSS variables, and zero reliance on heavy component frameworks.
