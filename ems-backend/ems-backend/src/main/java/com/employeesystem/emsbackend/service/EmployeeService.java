package com.employeesystem.emsbackend.service;

import com.employeesystem.emsbackend.dto.EmployeeStatsDto;
import com.employeesystem.emsbackend.entity.Employee;
import com.employeesystem.emsbackend.exception.DuplicateEmailException;
import com.employeesystem.emsbackend.exception.ResourceNotFoundException;
import com.employeesystem.emsbackend.repository.EmployeeJdbcRepository;
import com.employeesystem.emsbackend.repository.EmployeeRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service class orchestrating business logic between JPA and JDBC repositories.
 * 
 * - Spring Data JPA is used for standard entity CRUD transactions.
 * - Spring JdbcTemplate (via EmployeeJdbcRepository) is used for search, filtering, and statistical aggregations.
 */
@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final EmployeeJdbcRepository employeeJdbcRepository;

    public EmployeeService(EmployeeRepository employeeRepository, EmployeeJdbcRepository employeeJdbcRepository) {
        this.employeeRepository = employeeRepository;
        this.employeeJdbcRepository = employeeJdbcRepository;
    }

    /**
     * Retrieve all employees ordered by ID descending.
     * Backed by Spring Data JPA.
     */
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    /**
     * Find an employee by primary key ID.
     * Backed by Spring Data JPA.
     */
    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }

    /**
     * Find an employee by email address.
     * Preserved for backward compatibility with GET /api/emp/email-id/{mail}.
     */
    public Employee getEmployeeByEmail(String email) {
        return employeeRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with email: " + email));
    }

    /**
     * Create a new employee.
     * Validates email uniqueness and generates a formatted employee code (e.g. EMP001).
     * Backed by Spring Data JPA.
     */
    @Transactional
    public Employee createEmployee(Employee employee) {
        // Enforce unique email constraint
        if (employeeRepository.existsByEmail(employee.getEmail())) {
            throw new DuplicateEmailException("Email already exists: " + employee.getEmail());
        }

        // Auto-generate employee code if not provided
        if (employee.getEmployeeCode() == null || employee.getEmployeeCode().trim().isEmpty()) {
            employee.setEmployeeCode(generateUniqueEmployeeCode());
        }

        // Ensure default status
        if (employee.getStatus() == null || employee.getStatus().trim().isEmpty()) {
            employee.setStatus("ACTIVE");
        }

        return employeeRepository.save(employee);
    }

    /**
     * Update an existing employee.
     * Validates that the email is not already taken by another employee.
     * Backed by Spring Data JPA.
     */
    @Transactional
    public Employee updateEmployee(Long id, Employee employeeDetails) {
        Employee existingEmployee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));

        // Check if new email is in use by someone else
        if (employeeRepository.existsByEmailAndIdNot(employeeDetails.getEmail(), id)) {
            throw new DuplicateEmailException("Email already in use by another employee: " + employeeDetails.getEmail());
        }

        // Update fields
        existingEmployee.setFirstName(employeeDetails.getFirstName());
        existingEmployee.setLastName(employeeDetails.getLastName());
        existingEmployee.setEmail(employeeDetails.getEmail());
        
        if (employeeDetails.getEmployeeCode() != null && !employeeDetails.getEmployeeCode().trim().isEmpty()) {
            existingEmployee.setEmployeeCode(employeeDetails.getEmployeeCode());
        }
        existingEmployee.setPhone(employeeDetails.getPhone());
        existingEmployee.setGender(employeeDetails.getGender());
        existingEmployee.setDateOfBirth(employeeDetails.getDateOfBirth());
        existingEmployee.setAddress(employeeDetails.getAddress());
        existingEmployee.setCity(employeeDetails.getCity());
        existingEmployee.setState(employeeDetails.getState());
        existingEmployee.setDepartment(employeeDetails.getDepartment());
        existingEmployee.setDesignation(employeeDetails.getDesignation());
        existingEmployee.setEmploymentType(employeeDetails.getEmploymentType());
        existingEmployee.setDateOfJoining(employeeDetails.getDateOfJoining());
        existingEmployee.setSalary(employeeDetails.getSalary());
        existingEmployee.setBonus(employeeDetails.getBonus());
        existingEmployee.setWorkExperienceYears(employeeDetails.getWorkExperienceYears());
        existingEmployee.setPreviousCompany(employeeDetails.getPreviousCompany());
        existingEmployee.setPreviousDesignation(employeeDetails.getPreviousDesignation());
        existingEmployee.setQualification(employeeDetails.getQualification());
        existingEmployee.setSkills(employeeDetails.getSkills());
        existingEmployee.setReportingManager(employeeDetails.getReportingManager());
        existingEmployee.setEmergencyContactName(employeeDetails.getEmergencyContactName());
        existingEmployee.setEmergencyContactPhone(employeeDetails.getEmergencyContactPhone());
        
        if (employeeDetails.getStatus() != null && !employeeDetails.getStatus().trim().isEmpty()) {
            existingEmployee.setStatus(employeeDetails.getStatus());
        }

        return employeeRepository.save(existingEmployee);
    }

    /**
     * Delete an employee by ID.
     * Backed by Spring Data JPA.
     */
    @Transactional
    public void deleteEmployee(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
        employeeRepository.delete(employee);
    }

    /**
     * Full-text search across employee attributes using JDBC.
     */
    public List<Employee> searchEmployees(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAllEmployees();
        }
        return employeeJdbcRepository.searchEmployees(keyword);
    }

    /**
     * Filter employees by department using JDBC.
     */
    public List<Employee> getEmployeesByDepartment(String department) {
        return employeeJdbcRepository.findByDepartment(department);
    }

    /**
     * Filter employees by status using JDBC.
     */
    public List<Employee> getEmployeesByStatus(String status) {
        return employeeJdbcRepository.findByStatus(status);
    }

    /**
     * Calculate and return dashboard aggregate statistics using JDBC.
     */
    public EmployeeStatsDto getEmployeeStats() {
        return employeeJdbcRepository.getEmployeeStats();
    }

    /**
     * Helper to generate unique sequential employee code (e.g., EMP001, EMP002).
     */
    private synchronized String generateUniqueEmployeeCode() {
        long nextIndex = employeeRepository.findTopByOrderByIdDesc()
                .map(Employee::getId)
                .map(id -> id + 1L)
                .orElse(1L);

        String candidateCode = String.format("EMP%03d", nextIndex);
        while (employeeRepository.existsByEmployeeCode(candidateCode)) {
            nextIndex++;
            candidateCode = String.format("EMP%03d", nextIndex);
        }
        return candidateCode;
    }
}
