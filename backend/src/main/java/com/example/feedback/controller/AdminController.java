package com.example.feedback.controller;

import com.example.feedback.dto.AssignmentRequest;
import com.example.feedback.dto.ProjectRequest;
import com.example.feedback.model.*;
import com.example.feedback.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('HR_ADMIN')")
public class AdminController {

    @Autowired
    ProjectRepository projectRepository;
    @Autowired
    UserRepository userRepository;
    @Autowired
    ProjectAssignmentRepository projectAssignmentRepository;
    @Autowired
    FeedbackPeriodRepository feedbackPeriodRepository;
    @Autowired
    PMFeedbackRepository feedbackRepository;

    @PostMapping("/projects")
    public Project createProject(@RequestBody ProjectRequest request) {
        User pm = userRepository.findById(request.getPmId()).orElseThrow();
        Project project = new Project();
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setStartDate(request.getStartDate());
        project.setEndDate(request.getEndDate());
        project.setProjectManager(pm);
        return projectRepository.save(project);
    }

    @GetMapping("/projects")
    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    @PostMapping("/projects/assign")
    public ProjectAssignment assignEmployee(@RequestBody AssignmentRequest request) {
        Project p = projectRepository.findById(request.getProjectId()).orElseThrow();
        User e = userRepository.findById(request.getEmployeeId()).orElseThrow();
        ProjectAssignment pa = new ProjectAssignment();
        pa.setProject(p);
        pa.setEmployee(e);
        pa.setAssignedAt(request.getAssignedAt());
        return projectAssignmentRepository.save(pa);
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @PostMapping("/seed")
    public String seedData() {
        User pm = userRepository.findByEmail("alice@example.com").orElse(null);
        if (pm == null) {
            // Create Alice if invalid
            pm = new User();
            pm.setName("Alice Projects");
            pm.setEmail("alice@example.com");
            pm.setRole(UserRole.PROJECT_MANAGER);
            // Default password hash for 'password' (bcrypt) - hardcoded for simplicity as
            // we don't have encoder here easily
            // Actually, let's just find ANY PM or fail
            pm = userRepository.findAll().stream().filter(u -> u.getRole() == UserRole.PROJECT_MANAGER).findFirst()
                    .orElseThrow(() -> new RuntimeException("No PM found"));
        }

        for (int i = 1; i <= 25; i++) {
            Project p = new Project();
            p.setName("Force Seeded Project " + i);
            p.setDescription("Generated manual project " + i);
            p.setStartDate(java.time.LocalDate.now());
            p.setEndDate(java.time.LocalDate.now().plusMonths(6));
            p.setProjectManager(pm);
            p = projectRepository.save(p);

            // Assign emp1 to the first 5 projects
            if (i <= 5) {
                User emp = userRepository.findByEmail("emp1@example.com").orElse(null);
                if (emp == null)
                    emp = userRepository.findByEmail("bob@example.com").orElse(null); // Fallback

                if (emp != null) {
                    ProjectAssignment pa = new ProjectAssignment();
                    pa.setProject(p);
                    pa.setEmployee(emp);
                    pa.setAssignedAt(java.time.LocalDate.now());
                    projectAssignmentRepository.save(pa);

                    // Add Dummy Feedback
                    PMFeedback fb = new PMFeedback();
                    fb.setEmployee(emp);
                    fb.setProject(p);
                    fb.setReviewer(pm);
                    fb.setStrengths("Excellent technical skills and delivery.");
                    fb.setAreasOfImprovement("Communication could be more proactive.");
                    fb.setCollaborationNotes("Works well with the team.");
                    fb.setDeliveryNotes("Always on time.");
                    fb.setSubmittedAt(java.time.LocalDateTime.now());
                    feedbackRepository.save(fb);
                }
            }
        }
        return "Seeded 25 Projects & Assignments & Feedback";
    }
}
