package com.employeesystem.emsbackend.dto;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 * Data Transfer Object for dashboard overview statistics.
 * Aggregated using Spring JdbcTemplate queries.
 */
public class EmployeeStatsDto {
    private long totalEmployees;
    private long activeEmployees;
    private long onLeaveEmployees;
    private long resignedEmployees;
    private BigDecimal averageSalary;
    private BigDecimal totalPayroll;
    private double averageExperience;
    private List<DepartmentStatDto> departmentStats = new ArrayList<>();

    public EmployeeStatsDto() {
    }

    public EmployeeStatsDto(long totalEmployees, long activeEmployees, long onLeaveEmployees,
                            long resignedEmployees, BigDecimal averageSalary, BigDecimal totalPayroll,
                            double averageExperience, List<DepartmentStatDto> departmentStats) {
        this.totalEmployees = totalEmployees;
        this.activeEmployees = activeEmployees;
        this.onLeaveEmployees = onLeaveEmployees;
        this.resignedEmployees = resignedEmployees;
        this.averageSalary = averageSalary;
        this.totalPayroll = totalPayroll;
        this.averageExperience = averageExperience;
        this.departmentStats = departmentStats != null ? departmentStats : new ArrayList<>();
    }

    public long getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public long getActiveEmployees() {
        return activeEmployees;
    }

    public void setActiveEmployees(long activeEmployees) {
        this.activeEmployees = activeEmployees;
    }

    public long getOnLeaveEmployees() {
        return onLeaveEmployees;
    }

    public void setOnLeaveEmployees(long onLeaveEmployees) {
        this.onLeaveEmployees = onLeaveEmployees;
    }

    public long getResignedEmployees() {
        return resignedEmployees;
    }

    public void setResignedEmployees(long resignedEmployees) {
        this.resignedEmployees = resignedEmployees;
    }

    public BigDecimal getAverageSalary() {
        return averageSalary;
    }

    public void setAverageSalary(BigDecimal averageSalary) {
        this.averageSalary = averageSalary;
    }

    public BigDecimal getTotalPayroll() {
        return totalPayroll;
    }

    public void setTotalPayroll(BigDecimal totalPayroll) {
        this.totalPayroll = totalPayroll;
    }

    public double getAverageExperience() {
        return averageExperience;
    }

    public void setAverageExperience(double averageExperience) {
        this.averageExperience = averageExperience;
    }

    public List<DepartmentStatDto> getDepartmentStats() {
        return departmentStats;
    }

    public void setDepartmentStats(List<DepartmentStatDto> departmentStats) {
        this.departmentStats = departmentStats;
    }
}
