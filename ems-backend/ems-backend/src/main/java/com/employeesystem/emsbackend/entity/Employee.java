package com.employeesystem.emsbackend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Employee Entity representing the "employeess" table in MySQL.
 * 
 * Demonstrates:
 * - Spring Data JPA Entity Mapping
 * - Jakarta Bean Validation (@NotBlank, @Email, @Pattern, @DecimalMin, @Min)
 * - Lifecycle hooks (@PrePersist, @PreUpdate)
 * - Backward compatibility with existing schema (first_name, last_name, email_id)
 * - Explicit encapsulation (getters/setters) for standard OOP and cross-JDK reliability
 */
@Entity
@Table(name = "employeess")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Existing column: first_name
    @NotBlank(message = "First name is required")
    @Column(name = "first_name", nullable = false)
    private String firstName;

    // Existing column: last_name
    @NotBlank(message = "Last name is required")
    @Column(name = "last_name", nullable = false)
    private String lastName;

    // Existing column: email_id
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    @Column(name = "email_id", nullable = false, unique = true)
    private String email;

    // Unique employee code, auto-generated (e.g. EMP001, EMP002)
    @Column(name = "employee_code", unique = true)
    private String employeeCode;

    // Contact and Personal Info
    @Pattern(regexp = "^$|[0-9]{10}", message = "Phone number must be 10 digits")
    @Column(name = "phone")
    private String phone;

    @Column(name = "gender")
    private String gender; // Male, Female, Other

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    @Column(name = "address")
    private String address;

    @Column(name = "city")
    private String city;

    @Column(name = "state")
    private String state;

    // Job Information
    @Column(name = "department")
    private String department; // Engineering, HR, Finance, Marketing, Sales, Operations, IT Support

    @Column(name = "designation")
    private String designation;

    @Column(name = "employment_type")
    private String employmentType; // Full-time, Part-time, Contract, Intern

    @Column(name = "date_of_joining")
    private LocalDate dateOfJoining;

    // Compensation
    @DecimalMin(value = "0.0", inclusive = true, message = "Salary cannot be negative")
    @Column(name = "salary")
    private BigDecimal salary;

    @DecimalMin(value = "0.0", inclusive = true, message = "Bonus cannot be negative")
    @Column(name = "bonus")
    private BigDecimal bonus;

    // Experience and Background
    @Min(value = 0, message = "Work experience cannot be negative")
    @Column(name = "work_experience_years")
    private Double workExperienceYears;

    @Column(name = "previous_company")
    private String previousCompany;

    @Column(name = "previous_designation")
    private String previousDesignation;

    @Column(name = "qualification")
    private String qualification;

    @Column(name = "skills", length = 1000)
    private String skills; // Comma-separated list of skills

    // Organizational and Emergency Contact
    @Column(name = "reporting_manager")
    private String reportingManager;

    @Column(name = "emergency_contact_name")
    private String emergencyContactName;

    @Pattern(regexp = "^$|[0-9]{10}", message = "Emergency contact phone must be 10 digits")
    @Column(name = "emergency_contact_phone")
    private String emergencyContactPhone;

    // Status: ACTIVE, ON_LEAVE, RESIGNED (default is ACTIVE)
    @Column(name = "status")
    private String status = "ACTIVE";

    // Timestamps
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public Employee() {
    }

    public Employee(Long id, String firstName, String lastName, String email) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
    }

    @PrePersist
    protected void onCreate() {
        if (this.status == null || this.status.trim().isEmpty()) {
            this.status = "ACTIVE";
        }
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        if (this.status == null || this.status.trim().isEmpty()) {
            this.status = "ACTIVE";
        }
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getEmployeeCode() {
        return employeeCode;
    }

    public void setEmployeeCode(String employeeCode) {
        this.employeeCode = employeeCode;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public LocalDate getDateOfBirth() {
        return dateOfBirth;
    }

    public void setDateOfBirth(LocalDate dateOfBirth) {
        this.dateOfBirth = dateOfBirth;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public String getEmploymentType() {
        return employmentType;
    }

    public void setEmploymentType(String employmentType) {
        this.employmentType = employmentType;
    }

    public LocalDate getDateOfJoining() {
        return dateOfJoining;
    }

    public void setDateOfJoining(LocalDate dateOfJoining) {
        this.dateOfJoining = dateOfJoining;
    }

    public BigDecimal getSalary() {
        return salary;
    }

    public void setSalary(BigDecimal salary) {
        this.salary = salary;
    }

    public BigDecimal getBonus() {
        return bonus;
    }

    public void setBonus(BigDecimal bonus) {
        this.bonus = bonus;
    }

    public Double getWorkExperienceYears() {
        return workExperienceYears;
    }

    public void setWorkExperienceYears(Double workExperienceYears) {
        this.workExperienceYears = workExperienceYears;
    }

    public String getPreviousCompany() {
        return previousCompany;
    }

    public void setPreviousCompany(String previousCompany) {
        this.previousCompany = previousCompany;
    }

    public String getPreviousDesignation() {
        return previousDesignation;
    }

    public void setPreviousDesignation(String previousDesignation) {
        this.previousDesignation = previousDesignation;
    }

    public String getQualification() {
        return qualification;
    }

    public void setQualification(String qualification) {
        this.qualification = qualification;
    }

    public String getSkills() {
        return skills;
    }

    public void setSkills(String skills) {
        this.skills = skills;
    }

    public String getReportingManager() {
        return reportingManager;
    }

    public void setReportingManager(String reportingManager) {
        this.reportingManager = reportingManager;
    }

    public String getEmergencyContactName() {
        return emergencyContactName;
    }

    public void setEmergencyContactName(String emergencyContactName) {
        this.emergencyContactName = emergencyContactName;
    }

    public String getEmergencyContactPhone() {
        return emergencyContactPhone;
    }

    public void setEmergencyContactPhone(String emergencyContactPhone) {
        this.emergencyContactPhone = emergencyContactPhone;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
