package com.employeesystem.emsbackend.repository;

import com.employeesystem.emsbackend.dto.DepartmentStatDto;
import com.employeesystem.emsbackend.dto.EmployeeStatsDto;
import com.employeesystem.emsbackend.entity.Employee;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

/**
 * Spring JDBC Repository implementation using JdbcTemplate.
 * 
 * Demonstrates:
 * - Direct SQL execution without JPA overhead
 * - Parameterized queries preventing SQL Injection
 * - Custom RowMapper for converting SQL ResultSets to Java Domain Objects
 * - Aggregation functions (COUNT, SUM, AVG, GROUP BY) for high-performance reporting
 */
@Repository
public class EmployeeJdbcRepository {

    private final JdbcTemplate jdbcTemplate;

    public EmployeeJdbcRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    /**
     * RowMapper to transform each database record into an Employee entity.
     */
    private final RowMapper<Employee> employeeRowMapper = new RowMapper<Employee>() {
        @Override
        public Employee mapRow(ResultSet rs, int rowNum) throws SQLException {
            Employee emp = new Employee();
            emp.setId(rs.getLong("id"));
            emp.setFirstName(rs.getString("first_name"));
            emp.setLastName(rs.getString("last_name"));
            emp.setEmail(rs.getString("email_id"));

            // Nullable extended columns
            emp.setEmployeeCode(hasColumn(rs, "employee_code") ? rs.getString("employee_code") : null);
            emp.setPhone(hasColumn(rs, "phone") ? rs.getString("phone") : null);
            emp.setGender(hasColumn(rs, "gender") ? rs.getString("gender") : null);

            if (hasColumn(rs, "date_of_birth") && rs.getDate("date_of_birth") != null) {
                emp.setDateOfBirth(rs.getDate("date_of_birth").toLocalDate());
            }

            emp.setAddress(hasColumn(rs, "address") ? rs.getString("address") : null);
            emp.setCity(hasColumn(rs, "city") ? rs.getString("city") : null);
            emp.setState(hasColumn(rs, "state") ? rs.getString("state") : null);
            emp.setDepartment(hasColumn(rs, "department") ? rs.getString("department") : null);
            emp.setDesignation(hasColumn(rs, "designation") ? rs.getString("designation") : null);
            emp.setEmploymentType(hasColumn(rs, "employment_type") ? rs.getString("employment_type") : null);

            if (hasColumn(rs, "date_of_joining") && rs.getDate("date_of_joining") != null) {
                emp.setDateOfJoining(rs.getDate("date_of_joining").toLocalDate());
            }

            emp.setSalary(hasColumn(rs, "salary") ? rs.getBigDecimal("salary") : null);
            emp.setBonus(hasColumn(rs, "bonus") ? rs.getBigDecimal("bonus") : null);

            if (hasColumn(rs, "work_experience_years") && rs.getObject("work_experience_years") != null) {
                emp.setWorkExperienceYears(rs.getDouble("work_experience_years"));
            }

            emp.setPreviousCompany(hasColumn(rs, "previous_company") ? rs.getString("previous_company") : null);
            emp.setPreviousDesignation(hasColumn(rs, "previous_designation") ? rs.getString("previous_designation") : null);
            emp.setQualification(hasColumn(rs, "qualification") ? rs.getString("qualification") : null);
            emp.setSkills(hasColumn(rs, "skills") ? rs.getString("skills") : null);
            emp.setReportingManager(hasColumn(rs, "reporting_manager") ? rs.getString("reporting_manager") : null);
            emp.setEmergencyContactName(hasColumn(rs, "emergency_contact_name") ? rs.getString("emergency_contact_name") : null);
            emp.setEmergencyContactPhone(hasColumn(rs, "emergency_contact_phone") ? rs.getString("emergency_contact_phone") : null);
            emp.setStatus(hasColumn(rs, "status") && rs.getString("status") != null ? rs.getString("status") : "ACTIVE");

            if (hasColumn(rs, "created_at") && rs.getTimestamp("created_at") != null) {
                emp.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());
            }
            if (hasColumn(rs, "updated_at") && rs.getTimestamp("updated_at") != null) {
                emp.setUpdatedAt(rs.getTimestamp("updated_at").toLocalDateTime());
            }

            return emp;
        }

        private boolean hasColumn(ResultSet rs, String columnName) {
            try {
                rs.findColumn(columnName);
                return true;
            } catch (SQLException e) {
                return false;
            }
        }
    };

    /**
     * Search employees by keyword matching first name, last name, email, employee code, or designation.
     * Uses parameterized LIKE patterns to guarantee security against SQL injection.
     */
    public List<Employee> searchEmployees(String keyword) {
        String sql = """
            SELECT * FROM employeess
            WHERE LOWER(first_name) LIKE ?
               OR LOWER(last_name) LIKE ?
               OR LOWER(email_id) LIKE ?
               OR LOWER(employee_code) LIKE ?
               OR LOWER(designation) LIKE ?
               OR LOWER(department) LIKE ?
            ORDER BY id DESC
            """;
        String pattern = "%" + (keyword == null ? "" : keyword.trim().toLowerCase()) + "%";
        return jdbcTemplate.query(sql, employeeRowMapper, pattern, pattern, pattern, pattern, pattern, pattern);
    }

    /**
     * Filter employees by department name.
     */
    public List<Employee> findByDepartment(String department) {
        String sql = "SELECT * FROM employeess WHERE LOWER(department) = LOWER(?) ORDER BY id DESC";
        return jdbcTemplate.query(sql, employeeRowMapper, department.trim());
    }

    /**
     * Filter employees by status (ACTIVE, ON_LEAVE, RESIGNED).
     */
    public List<Employee> findByStatus(String status) {
        String sql = "SELECT * FROM employeess WHERE UPPER(status) = UPPER(?) ORDER BY id DESC";
        return jdbcTemplate.query(sql, employeeRowMapper, status.trim());
    }

    /**
     * Aggregate reporting statistics using SQL functions (COUNT, SUM, AVG, GROUP BY).
     */
    public EmployeeStatsDto getEmployeeStats() {
        String aggregateSql = """
            SELECT
                COUNT(*) AS total_count,
                COALESCE(SUM(CASE WHEN UPPER(status) = 'ACTIVE' THEN 1 ELSE 0 END), 0) AS active_count,
                COALESCE(SUM(CASE WHEN UPPER(status) = 'ON_LEAVE' THEN 1 ELSE 0 END), 0) AS on_leave_count,
                COALESCE(SUM(CASE WHEN UPPER(status) = 'RESIGNED' THEN 1 ELSE 0 END), 0) AS resigned_count,
                COALESCE(AVG(salary), 0) AS avg_salary,
                COALESCE(SUM(salary), 0) AS total_payroll,
                COALESCE(AVG(work_experience_years), 0) AS avg_experience
            FROM employeess
            """;

        EmployeeStatsDto stats = jdbcTemplate.queryForObject(aggregateSql, (rs, rowNum) -> {
            EmployeeStatsDto dto = new EmployeeStatsDto();
            dto.setTotalEmployees(rs.getLong("total_count"));
            dto.setActiveEmployees(rs.getLong("active_count"));
            dto.setOnLeaveEmployees(rs.getLong("on_leave_count"));
            dto.setResignedEmployees(rs.getLong("resigned_count"));
            dto.setAverageSalary(BigDecimal.valueOf(rs.getDouble("avg_salary")).setScale(2, RoundingMode.HALF_UP));
            dto.setTotalPayroll(rs.getBigDecimal("total_payroll") != null ? rs.getBigDecimal("total_payroll").setScale(2, RoundingMode.HALF_UP) : BigDecimal.ZERO);
            dto.setAverageExperience(Math.round(rs.getDouble("avg_experience") * 10.0) / 10.0);
            return dto;
        });

        if (stats == null) {
            stats = new EmployeeStatsDto();
        }

        // Query department distribution and average salary per department
        String deptSql = """
            SELECT
                department,
                COUNT(*) AS dept_count,
                COALESCE(AVG(salary), 0) AS avg_salary
            FROM employeess
            WHERE department IS NOT NULL AND TRIM(department) <> ''
            GROUP BY department
            ORDER BY dept_count DESC
            """;

        List<DepartmentStatDto> deptStats = jdbcTemplate.query(deptSql, (rs, rowNum) -> {
            DepartmentStatDto dept = new DepartmentStatDto();
            dept.setDepartment(rs.getString("department"));
            dept.setEmployeeCount(rs.getLong("dept_count"));
            dept.setAverageSalary(BigDecimal.valueOf(rs.getDouble("avg_salary")).setScale(2, RoundingMode.HALF_UP));
            return dept;
        });

        stats.setDepartmentStats(deptStats);
        return stats;
    }
}
