package com.example.feedback.repository;

import com.example.feedback.model.EmployeeReflection;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface EmployeeReflectionRepository extends JpaRepository<EmployeeReflection, Long> {
    Optional<EmployeeReflection> findByFeedbackId(Long feedbackId);
}
