package com.example.feedback;

import com.example.feedback.model.User;
import com.example.feedback.model.UserRole;
import com.example.feedback.repository.ProjectAssignmentRepository;
import com.example.feedback.repository.ProjectRepository;
import com.example.feedback.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Autowired
    ProjectRepository projectRepository;

    @Autowired
    ProjectAssignmentRepository assignmentRepository;

    @Autowired
    com.example.feedback.repository.PMFeedbackRepository feedbackRepository;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            // Create Admin
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@example.com");
            admin.setPasswordHash(passwordEncoder.encode("password"));
            admin.setRole(UserRole.HR_ADMIN);
            userRepository.save(admin);

            // Create PM
            User pm = new User();
            pm.setName("Alice Projects");
            pm.setEmail("alice@example.com");
            pm.setPasswordHash(passwordEncoder.encode("password"));
            pm.setRole(UserRole.PROJECT_MANAGER);
            userRepository.save(pm);

            // Create More PMs
            String[] pmNames = { "Charlie Manager", "Diana Lead", "Evan Supervisor" };
            for (String name : pmNames) {
                User p = new User();
                p.setName(name);
                p.setEmail(name.split(" ")[0].toLowerCase() + "@example.com");
                p.setPasswordHash(passwordEncoder.encode("password"));
                p.setRole(UserRole.PROJECT_MANAGER);
                userRepository.save(p);
            }

            // Create Employee

            // Create Employee
            User emp = new User();
            emp.setName("Bob Builder");
            emp.setEmail("bob@example.com");
            emp.setPasswordHash(passwordEncoder.encode("password"));
            emp.setRole(UserRole.EMPLOYEE);
            userRepository.save(emp);

            // Create 5 more employees
            for (int i = 1; i <= 5; i++) {
                User e = new User();
                e.setName("Employee " + i);
                e.setEmail("emp" + i + "@example.com");
                e.setPasswordHash(passwordEncoder.encode("password"));
                e.setRole(UserRole.EMPLOYEE);
                userRepository.save(e);
            }
            System.out.println("Seeded initial users.");
        }

        if (projectRepository.count() < 10) {
            User pm = userRepository.findByEmail("alice@example.com").orElse(null);
            if (pm == null) {
                pm = userRepository.findAll().stream().filter(u -> u.getRole() == UserRole.PROJECT_MANAGER).findFirst()
                        .orElse(null);
            }

            if (pm != null) {
                java.util.List<User> allPms = userRepository.findAll().stream()
                        .filter(u -> u.getRole() == UserRole.PROJECT_MANAGER)
                        .toList();

                // Create 20 Projects
                for (int i = 1; i <= 20; i++) {
                    com.example.feedback.model.Project p = new com.example.feedback.model.Project();
                    p.setName("Project Alpha " + i);
                    p.setDescription("Description for project " + i);
                    p.setStartDate(java.time.LocalDate.now());
                    p.setEndDate(java.time.LocalDate.now().plusMonths(3));
                    // Rotate PMs
                    p.setProjectManager(allPms.get(i % allPms.size()));
                    projectRepository.save(p);
                }

                // Create 30 More Projects
                for (int i = 1; i <= 30; i++) {
                    com.example.feedback.model.Project p = new com.example.feedback.model.Project();
                    p.setName("Project Beta " + i);
                    p.setDescription("Advanced development for " + i);
                    p.setStartDate(java.time.LocalDate.now().minusWeeks(2));
                    p.setEndDate(java.time.LocalDate.now().plusMonths(6));
                    p.setProjectManager(allPms.get(i % allPms.size()));
                    projectRepository.save(p);
                }

                System.out.println("Seeded Total 50 Projects across " + allPms.size() + " PMs.");
            }
        }

        // --- GLOBAL FEEDBACK SEEDER ---
        // Ensure emp1 has assignments and feedback
        User emp1 = userRepository.findByEmail("emp1@example.com").orElse(null);
        if (emp1 != null) {
            long assignmentCount = assignmentRepository.count(); // Approximate check, or check specifically for emp1 if
                                                                 // needed
            // Let's just blindly try to assign to first 5 projects if not already assigned
            // (catch exception or check exist)
            // Simpler: iterate first 5 projects, check if assigned.

            java.util.List<com.example.feedback.model.Project> projects = projectRepository.findAll();
            User pm = userRepository.findByEmail("alice@example.com").orElse(null);

            if (!projects.isEmpty() && pm != null) {
                int limit = Math.min(5, projects.size());
                for (int i = 0; i < limit; i++) {
                    com.example.feedback.model.Project p = projects.get(i);

                    // Check assignment
                    // Since we don't have a repo method exposed here easily, we rely on try-catch
                    // or just create if count is low
                    // For demo speed, let's just create and ignore error if dup (or assumption)
                    // Proper way: add a check.

                    // Let's assume on fresh db or if assignments are empty.
                    if (assignmentRepository.count() < 5) {
                        com.example.feedback.model.ProjectAssignment pa = new com.example.feedback.model.ProjectAssignment();
                        pa.setProject(p);
                        pa.setEmployee(emp1);
                        pa.setAssignedAt(java.time.LocalDate.now());
                        assignmentRepository.save(pa);

                        com.example.feedback.model.PMFeedback fb = new com.example.feedback.model.PMFeedback();
                        fb.setEmployee(emp1);
                        fb.setProject(p);
                        fb.setReviewer(pm);
                        fb.setStrengths("Consistently delivers high quality code for " + p.getName());
                        fb.setAreasOfImprovement("Can engage more in design discussions.");
                        fb.setCollaborationNotes("Helpful to juniors.");
                        fb.setDeliveryNotes(" delivered feature X on time.");
                        fb.setSubmittedAt(java.time.LocalDateTime.now());
                        feedbackRepository.save(fb);
                    }
                }
                if (assignmentRepository.count() > 0) {
                    System.out.println("Seeded Assignments and Feedback for emp1.");
                }
            }
        }
    }
}
