package com.example.feedback.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "employee_reflections")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeReflection {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "feedback_id", unique = true)
    private PMFeedback feedback;

    @Column(name = "reflection_text", columnDefinition = "TEXT", nullable = false)
    private String reflectionText;

    @Column(name = "learning_outcomes", columnDefinition = "TEXT")
    private String learningOutcomes;

    @Column(name = "acknowledged_at")
    private LocalDateTime acknowledgedAt = LocalDateTime.now();
}
