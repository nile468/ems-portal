package com.employeesystem.emsbackend.controller;

import com.employeesystem.emsbackend.dto.EmployeeStatsDto;
import com.employeesystem.emsbackend.entity.Employee;
import com.employeesystem.emsbackend.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST Controller for Employee Management operations.
 * Maps to "/api/emp" and supports both existing legacy endpoints and new JDBC-powered features.
 */
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/emp")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // ==========================================
    // Existing Core Endpoints (Backward Compatible)
    // ==========================================

    /**
     * GET /api/emp - Retrieve all employees.
     */
    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees() {
        List<Employee> employees = employeeService.getAllEmployees();
        return ResponseEntity.ok(employees);
    }

    /**
     * POST /api/emp - Create a new employee with validation.
     */
    @PostMapping
    public ResponseEntity<Employee> createEmployee(@Valid @RequestBody Employee employee) {
        Employee savedEmployee = employeeService.createEmployee(employee);
        return new ResponseEntity<>(savedEmployee, HttpStatus.CREATED);
    }

    /**
     * GET /api/emp/{id} - Get employee by primary key ID.
     */
    @GetMapping("{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable("id") Long id) {
        Employee employee = employeeService.getEmployeeById(id);
        return ResponseEntity.ok(employee);
    }

    /**
     * PUT /api/emp/{id} - Update employee details with validation.
     */
    @PutMapping("{id}")
    public ResponseEntity<Employee> updateEmployee(@PathVariable("id") Long id,
                                                   @Valid @RequestBody Employee employee) {
        Employee updatedEmployee = employeeService.updateEmployee(id, employee);
        return ResponseEntity.ok(updatedEmployee);
    }

    /**
     * DELETE /api/emp/{id} - Delete employee by ID.
     */
    @DeleteMapping("{id}")
    public ResponseEntity<String> deleteEmployee(@PathVariable("id") Long id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity.ok("Employee deleted successfully!");
    }

    /**
     * GET /api/emp/email-id/{mail} - Legacy endpoint to find employee by email.
     */
    @GetMapping("/email-id/{mail}")
    public ResponseEntity<Employee> getEmployeeByEmail(@PathVariable("mail") String mail) {
        Employee employee = employeeService.getEmployeeByEmail(mail);
        return ResponseEntity.ok(employee);
    }

    // ==========================================
    // New Feature Endpoints (JDBC-Powered)
    // ==========================================

    /**
     * GET /api/emp/search?keyword= - Search employees by keyword using SQL LIKE queries.
     */
    @GetMapping("/search")
    public ResponseEntity<List<Employee>> searchEmployees(
            @RequestParam(name = "keyword", required = false, defaultValue = "") String keyword) {
        List<Employee> results = employeeService.searchEmployees(keyword);
        return ResponseEntity.ok(results);
    }

    /**
     * GET /api/emp/department/{name} - Filter employees by department.
     */
    @GetMapping("/department/{name}")
    public ResponseEntity<List<Employee>> getEmployeesByDepartment(@PathVariable("name") String name) {
        List<Employee> employees = employeeService.getEmployeesByDepartment(name);
        return ResponseEntity.ok(employees);
    }

    /**
     * GET /api/emp/status/{status} - Filter employees by status (ACTIVE, ON_LEAVE, RESIGNED).
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Employee>> getEmployeesByStatus(@PathVariable("status") String status) {
        List<Employee> employees = employeeService.getEmployeesByStatus(status);
        return ResponseEntity.ok(employees);
    }

    /**
     * GET /api/emp/stats - Retrieve dashboard aggregate statistics.
     */
    @GetMapping("/stats")
    public ResponseEntity<EmployeeStatsDto> getEmployeeStats() {
        EmployeeStatsDto stats = employeeService.getEmployeeStats();
        return ResponseEntity.ok(stats);
    }
}
