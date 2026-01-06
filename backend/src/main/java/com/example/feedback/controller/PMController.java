package com.example.feedback.controller;

import com.example.feedback.dto.FeedbackRequest;
import com.example.feedback.model.*;
import com.example.feedback.repository.*;
import com.example.feedback.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/pm")
@PreAuthorize("hasRole('PROJECT_MANAGER') or hasRole('HR_ADMIN')")
public class PMController {

    @Autowired
    PMFeedbackRepository feedbackRepository;
    @Autowired
    ProjectRepository projectRepository;
    @Autowired
    UserRepository userRepository;
    @Autowired
    FeedbackPeriodRepository periodRepository;

    @GetMapping("/projects")
    public List<Project> getMyProjects(Authentication authentication) {
        UserDetailsImpl user = (UserDetailsImpl) authentication.getPrincipal();
        return projectRepository.findByProjectManagerId(user.getId());
    }

    @PostMapping("/feedback")
    public PMFeedback submitFeedback(@RequestBody FeedbackRequest request, Authentication authentication) {
        UserDetailsImpl user = (UserDetailsImpl) authentication.getPrincipal();
        User reviewer = userRepository.findById(user.getId()).orElseThrow();
        User employee = userRepository.findById(request.getEmployeeId()).orElseThrow();
        Project project = projectRepository.findById(request.getProjectId()).orElseThrow();
        // Period is optional for now or created on fly, assuming simplicty
        // For demo, we might skip period check or fetch if exists

        PMFeedback feedback = new PMFeedback();
        feedback.setEmployee(employee);
        feedback.setProject(project);
        feedback.setReviewer(reviewer);
        feedback.setStrengths(request.getStrengths());
        feedback.setAreasOfImprovement(request.getAreasOfImprovement());
        feedback.setCollaborationNotes(request.getCollaborationNotes());
        feedback.setDeliveryNotes(request.getDeliveryNotes());
        feedback.setSubmittedAt(LocalDateTime.now());

        return feedbackRepository.save(feedback);
    }

    @GetMapping("/feedback")
    public List<PMFeedback> getGivenFeedback(Authentication authentication) {
        UserDetailsImpl user = (UserDetailsImpl) authentication.getPrincipal();
        return feedbackRepository.findByReviewerId(user.getId());
    }

    @GetMapping("/employees")
    public List<User> getEmployees() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() == UserRole.EMPLOYEE)
                .toList();
    }
}
