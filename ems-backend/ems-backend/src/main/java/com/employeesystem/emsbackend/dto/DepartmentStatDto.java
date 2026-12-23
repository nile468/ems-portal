package com.employeesystem.emsbackend.dto;

import java.math.BigDecimal;

/**
 * Data Transfer Object representing aggregate statistics for a single department.
 */
public class DepartmentStatDto {
    private String department;
    private long employeeCount;
    private BigDecimal averageSalary;

    public DepartmentStatDto() {
    }

    public DepartmentStatDto(String department, long employeeCount, BigDecimal averageSalary) {
        this.department = department;
        this.employeeCount = employeeCount;
        this.averageSalary = averageSalary;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public long getEmployeeCount() {
        return employeeCount;
    }

    public void setEmployeeCount(long employeeCount) {
        this.employeeCount = employeeCount;
    }

    public BigDecimal getAverageSalary() {
        return averageSalary;
    }

    public void setAverageSalary(BigDecimal averageSalary) {
        this.averageSalary = averageSalary;
    }
}
