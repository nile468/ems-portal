package com.employeesystem.emsbackend.repository;

import com.employeesystem.emsbackend.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Spring Data JPA Repository for standard Employee CRUD operations.
 * Handles entity persistence, automated SQL generation, and basic queries.
 */
@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Find employee by email (used by /api/emp/email-id/{mail})
    Optional<Employee> findByEmail(String email);

    // Check if an email is already registered
    boolean existsByEmail(String email);

    // Check if an email belongs to any other employee during update
    boolean existsByEmailAndIdNot(String email, Long id);

    // Check if an employeeCode already exists
    boolean existsByEmployeeCode(String employeeCode);

    // Get the employee with the highest ID to support sequential employee code generation
    Optional<Employee> findTopByOrderByIdDesc();
}
