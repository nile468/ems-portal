package com.employeesystem.emsbackend.config;

import com.employeesystem.emsbackend.entity.Employee;
import com.employeesystem.emsbackend.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

/**
 * DataSeeder component running at application startup.
 * Automatically populates 10 realistic sample employees if the database table is empty.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;

    public DataSeeder(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Override
    public void run(String... args) {
        if (employeeRepository.count() == 0) {
            System.out.println(">>> Database 'employeess' table is empty. Seeding 10 sample employees...");

            List<Employee> seedList = Arrays.asList(
                createEmployee(
                    "Aarav", "Sharma", "aarav.sharma@example.com", "EMP001", "9876543210", "Male",
                    LocalDate.of(1994, 5, 14), "101 Cyber Towers, Hitec City", "Hyderabad", "Telangana",
                    "Engineering", "Senior Software Engineer", "Full-time", LocalDate.of(2021, 3, 15),
                    new BigDecimal("125000"), new BigDecimal("15000"), 5.5, "Infosys", "Software Engineer",
                    "B.Tech Computer Science", "Java, Spring Boot, React, Microservices, Docker",
                    "Rajesh Khanna", "Sunita Sharma", "9876543211", "ACTIVE"
                ),
                createEmployee(
                    "Priya", "Patel", "priya.patel@example.com", "EMP002", "9823456789", "Female",
                    LocalDate.of(1996, 8, 22), "402 Palm Meadows, Whitefield", "Bengaluru", "Karnataka",
                    "HR", "HR Manager", "Full-time", LocalDate.of(2022, 1, 10),
                    new BigDecimal("85000"), new BigDecimal("8000"), 4.0, "Wipro", "Senior HR Associate",
                    "MBA Human Resources", "Talent Acquisition, Employee Relations, Payroll, HRIS",
                    "Sanjay Mehta", "Kishore Patel", "9823456780", "ACTIVE"
                ),
                createEmployee(
                    "Rohan", "Verma", "rohan.verma@example.com", "EMP003", "9712345678", "Male",
                    LocalDate.of(1997, 11, 3), "12 Bandra Kurla Complex", "Mumbai", "Maharashtra",
                    "Engineering", "Full Stack Developer", "Full-time", LocalDate.of(2022, 6, 1),
                    new BigDecimal("95000"), new BigDecimal("10000"), 3.2, "TCS", "Systems Engineer",
                    "B.E. Information Technology", "React, Node.js, Spring Boot, MySQL, REST APIs",
                    "Aarav Sharma", "Meena Verma", "9712345679", "ACTIVE"
                ),
                createEmployee(
                    "Ananya", "Iyer", "ananya.iyer@example.com", "EMP004", "9934567890", "Female",
                    LocalDate.of(1995, 2, 18), "77 Anna Salai, T. Nagar", "Chennai", "Tamil Nadu",
                    "Finance", "Financial Analyst", "Full-time", LocalDate.of(2020, 9, 20),
                    new BigDecimal("90000"), new BigDecimal("12000"), 4.5, "Cognizant", "Financial Associate",
                    "M.Com, CFA Level 2", "Financial Modeling, Budgeting, Auditing, Excel, ERP",
                    "Vikram Sethi", "Gopal Iyer", "9934567891", "ACTIVE"
                ),
                createEmployee(
                    "Vikram", "Malhotra", "vikram.malhotra@example.com", "EMP005", "9654321987", "Male",
                    LocalDate.of(1996, 7, 30), "55 Connaught Place", "New Delhi", "Delhi",
                    "Marketing", "Marketing Lead", "Full-time", LocalDate.of(2023, 2, 15),
                    new BigDecimal("80000"), new BigDecimal("9000"), 3.8, "Zomato", "Growth Specialist",
                    "BBA Marketing", "SEO, Content Strategy, Google Ads, Brand Marketing",
                    "Neha Kulkarni", "Ashok Malhotra", "9654321988", "ACTIVE"
                ),
                createEmployee(
                    "Sneha", "Reddy", "sneha.reddy@example.com", "EMP006", "9543216789", "Female",
                    LocalDate.of(1993, 10, 12), "88 Jubilee Hills", "Hyderabad", "Telangana",
                    "Sales", "Enterprise Sales Lead", "Full-time", LocalDate.of(2019, 11, 4),
                    new BigDecimal("110000"), new BigDecimal("25000"), 6.0, "Tech Mahindra", "Key Account Executive",
                    "MBA Sales & Marketing", "B2B Sales, CRM, Client Retention, Contract Negotiation",
                    "Rajesh Khanna", "Venkat Reddy", "9543216788", "ACTIVE"
                ),
                createEmployee(
                    "Arjun", "Kapoor", "arjun.kapoor@example.com", "EMP007", "9432167895", "Male",
                    LocalDate.of(1998, 4, 25), "23 Sector 18", "Noida", "Uttar Pradesh",
                    "Operations", "Operations Specialist", "Full-time", LocalDate.of(2023, 8, 1),
                    new BigDecimal("75000"), new BigDecimal("5000"), 2.5, "Swiggy", "Operations Associate",
                    "B.Com", "Supply Chain, Logistics, Vendor Management, Process Automation",
                    "Sanjay Mehta", "Ramesh Kapoor", "9432167896", "ACTIVE"
                ),
                createEmployee(
                    "Neha", "Gupta", "neha.gupta@example.com", "EMP008", "9321678954", "Female",
                    LocalDate.of(1999, 1, 15), "14 Salt Lake Sector V", "Kolkata", "West Bengal",
                    "IT Support", "Systems Administrator", "Full-time", LocalDate.of(2024, 1, 15),
                    new BigDecimal("65000"), new BigDecimal("4000"), 2.0, "HCL Tech", "Desktop Support Engineer",
                    "B.Sc Computer Science", "Linux, Windows Server, Networking, Active Directory, Jira",
                    "Aarav Sharma", "Rakesh Gupta", "9321678955", "ACTIVE"
                ),
                createEmployee(
                    "Aditya", "Joshi", "aditya.joshi@example.com", "EMP009", "9216789543", "Male",
                    LocalDate.of(1994, 9, 8), "99 Koregaon Park", "Pune", "Maharashtra",
                    "Engineering", "DevOps Engineer", "Full-time", LocalDate.of(2021, 7, 19),
                    new BigDecimal("115000"), new BigDecimal("14000"), 4.8, "Persistent Systems", "Cloud Engineer",
                    "B.Tech Information Technology", "Kubernetes, Docker, AWS, Terraform, CI/CD, Jenkins",
                    "Aarav Sharma", "Pradeep Joshi", "9216789544", "ON_LEAVE"
                ),
                createEmployee(
                    "Divya", "Nair", "divya.nair@example.com", "EMP010", "9109876543", "Female",
                    LocalDate.of(1995, 12, 5), "31 MG Road", "Kochi", "Kerala",
                    "Engineering", "QA Automation Lead", "Full-time", LocalDate.of(2020, 5, 10),
                    new BigDecimal("88000"), new BigDecimal("7000"), 3.5, "UST Global", "QA Engineer",
                    "B.Tech Electronics & Communication", "Selenium, JUnit, TestNG, Cypress, API Testing, Postman",
                    "Aarav Sharma", "Mohan Nair", "9109876542", "RESIGNED"
                )
            );

            employeeRepository.saveAll(seedList);
            System.out.println(">>> Successfully seeded 10 sample employees into the database!");
        } else {
            System.out.println(">>> Database already contains " + employeeRepository.count() + " employees. Skipping DataSeeder.");
        }
    }

    private Employee createEmployee(
            String firstName, String lastName, String email, String code, String phone, String gender,
            LocalDate dob, String address, String city, String state, String department, String designation,
            String employmentType, LocalDate doj, BigDecimal salary, BigDecimal bonus, Double exp,
            String prevCompany, String prevDesignation, String qualification, String skills,
            String reportingManager, String emContactName, String emContactPhone, String status
    ) {
        Employee emp = new Employee();
        emp.setFirstName(firstName);
        emp.setLastName(lastName);
        emp.setEmail(email);
        emp.setEmployeeCode(code);
        emp.setPhone(phone);
        emp.setGender(gender);
        emp.setDateOfBirth(dob);
        emp.setAddress(address);
        emp.setCity(city);
        emp.setState(state);
        emp.setDepartment(department);
        emp.setDesignation(designation);
        emp.setEmploymentType(employmentType);
        emp.setDateOfJoining(doj);
        emp.setSalary(salary);
        emp.setBonus(bonus);
        emp.setWorkExperienceYears(exp);
        emp.setPreviousCompany(prevCompany);
        emp.setPreviousDesignation(prevDesignation);
        emp.setQualification(qualification);
        emp.setSkills(skills);
        emp.setReportingManager(reportingManager);
        emp.setEmergencyContactName(emContactName);
        emp.setEmergencyContactPhone(emContactPhone);
        emp.setStatus(status);
        return emp;
    }
}
