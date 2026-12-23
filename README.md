# EMS Portal — Employee Management System

A full-stack Employee Management System built with **Spring Boot 3.2.4 (Java 17)**, **MySQL**, and **React 18 (Vite)**. It combines **Spring Data JPA** for CRUD operations with **Spring JDBC (`JdbcTemplate`)** for parameterized search, filtering, and dashboard aggregate queries.

## Screenshots

Sample UI previews of the application (replace with fresh live captures anytime):

### Admin Login Page
![Admin Login Page](screenshots/login-page.png)

### Dashboard
![EMS Portal Dashboard](screenshots/dashboard.png)

### Employee Directory
![Employee Directory](screenshots/employee-directory.png)

<!-- Optional: add a screenshot of the Add/Edit form or Employee Details page
### Employee Details
![Employee Details](screenshots/employee-details.png)
-->

## Features

### Backend (Spring Boot)
- **Dual Persistence Layer:**
  - **Spring Data JPA (`EmployeeRepository`)** handles standard CRUD operations on the `employeess` table.
  - **Spring JDBC (`EmployeeJdbcRepository`)** uses `JdbcTemplate` with a custom `RowMapper` for parameterized `LIKE` search, department/status filtering, and SQL aggregates (`COUNT`, `SUM`, `AVG`, `GROUP BY`).
- **Employee Data Model:** Personal details, contact info, auto-generated unique `employeeCode` (e.g., `EMP001`), department, designation, employment type, joining date, salary, bonus, experience, previous company/role, qualification, skills, reporting manager, emergency contact, status (`ACTIVE`, `ON_LEAVE`, `RESIGNED`), and audit timestamps (`createdAt`, `updatedAt`).
- **Input Validation:** Jakarta Bean Validation (`@NotBlank`, `@Email`, `@Pattern` for 10-digit phone numbers, `@DecimalMin`, `@Min`).
- **Structured Error Handling:** `@RestControllerAdvice` (`GlobalExceptionHandler`) returns JSON errors with `400` (field-level validation map), `404` (not found), `409` (duplicate email), and `500` responses.
- **Automatic Sample Data Seeding:** `DataSeeder` (`CommandLineRunner`) inserts 10 sample employees on startup if the table is empty.

### Frontend (React 18 + Vite)
- **Demo Admin Login (`/login`):** Client-side login screen (`admin` / `12345`) with show/hide password toggle and logout buttons. Session state is stored in `localStorage`.
  > Note: This is a simple demo gate for a college project. Production apps should implement backend authentication (e.g., Spring Security with hashed passwords).
- **Dashboard (`/`):** 6 KPI stat cards (Total Workforce, Active Staff, On Leave, Monthly Payroll, Average Salary, Avg. Experience), department quick-filter chips, Recharts bar chart (staff by department), Recharts donut chart (status breakdown), and recent employees list.
- **Employee Directory (`/employees`):** Search box (calls backend JDBC search), department and status filters, sorting (newest, name A–Z/Z–A, salary high/low, experience, joining date), client-side pagination (10 per page), delete confirmation modal, and toast notifications.
- **Add / Edit Employee (`/add-employee`, `/edit-employee/:id`, `/update-employee/:id`):** Multi-section form with inline validation feedback.
- **Employee Profile (`/employee/:id`):** Detailed view organized by section with quick edit/back actions.
- **Backend Offline Banner:** Displays a retry message if the Spring Boot API at `http://localhost:8080/api/emp` is unreachable.

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| Backend | Java 17, Spring Boot 3.2.4, Spring Web, Spring Data JPA, Spring JDBC, Jakarta Validation, Maven |
| Database | MySQL 8.x (`MySQL8Dialect`, `ddl-auto=update`) |
| Frontend | React 18, Vite 5, React Router DOM 6, Axios, Bootstrap 5, Bootstrap Icons, Recharts |

## API Endpoints

Base path: `/api/emp`

| Method | Endpoint | Layer | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/emp` | JPA | List all employees (ordered by ID descending) |
| `POST` | `/api/emp` | JPA | Create a new employee (validates input & unique email) |
| `GET` | `/api/emp/{id}` | JPA | Get an employee by ID |
| `PUT` | `/api/emp/{id}` | JPA | Update an employee by ID |
| `DELETE` | `/api/emp/{id}` | JPA | Delete an employee by ID |
| `GET` | `/api/emp/email-id/{mail}` | JPA | Find an employee by email (legacy endpoint) |
| `GET` | `/api/emp/search?keyword=` | JDBC | Parameterized search across name, email, code, designation, department |
| `GET` | `/api/emp/department/{name}` | JDBC | Filter employees by department |
| `GET` | `/api/emp/status/{status}` | JDBC | Filter employees by status (`ACTIVE`, `ON_LEAVE`, `RESIGNED`) |
| `GET` | `/api/emp/stats` | JDBC | Dashboard KPIs and per-department aggregations |

## Setup & Run (Windows)

### Prerequisites
- JDK 17+
- Node.js 18+ and npm
- MySQL Server 8.x running on `localhost:3306`

### 1. Create the Database
```sql
CREATE DATABASE IF NOT EXISTS employee;
```

### 2. Configure Backend Credentials
Copy `ems-backend/ems-backend/src/main/resources/application.properties.example` to `application.properties` in the same folder and set your MySQL password:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.jpa.hibernate.ddl-auto=update
```

`application.properties` is listed in `.gitignore` so local credentials stay out of Git.

### 3. Run the Backend
```powershell
cd ems-backend\ems-backend
.\mvnw clean compile
.\mvnw spring-boot:run
```
Backend runs at `http://localhost:8080`. On first run with an empty table, `DataSeeder` inserts 10 sample employees.

### 4. Run the Frontend
In a separate terminal:
```powershell
cd ems-fullstack
npm install
npm run dev
```
Open `http://localhost:5173` and sign in with:
- **Username:** `admin`
- **Password:** `12345`

### 5. Build & Lint Checks
```powershell
# Backend
cd ems-backend\ems-backend
.\mvnw clean compile

# Frontend
cd ems-fullstack
npm run lint
npm run build
```
