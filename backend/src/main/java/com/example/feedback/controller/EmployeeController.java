package com.example.feedback.controller;

import com.example.feedback.dto.ReflectionRequest;
import com.example.feedback.model.*;
import com.example.feedback.repository.*;
import com.example.feedback.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/employee")
public class EmployeeController {

    @Autowired
    PMFeedbackRepository feedbackRepository;
    @Autowired
    EmployeeReflectionRepository reflectionRepository;

    @GetMapping("/feedback")
    public List<PMFeedback> getMyFeedback(Authentication authentication) {
        UserDetailsImpl user = (UserDetailsImpl) authentication.getPrincipal();
        return feedbackRepository.findByEmployeeId(user.getId());
    }

    @PostMapping("/reflection")
    public EmployeeReflection addReflection(@RequestBody ReflectionRequest request) {
        PMFeedback feedback = feedbackRepository.findById(request.getFeedbackId()).orElseThrow();

        EmployeeReflection reflection = new EmployeeReflection();
        reflection.setFeedback(feedback);
        reflection.setReflectionText(request.getReflectionText());
        reflection.setLearningOutcomes(request.getLearningOutcomes());
        reflection.setAcknowledgedAt(LocalDateTime.now());

        return reflectionRepository.save(reflection);
    }
}
