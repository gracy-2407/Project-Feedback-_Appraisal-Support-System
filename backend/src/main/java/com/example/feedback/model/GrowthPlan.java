package com.example.feedback.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "growth_plans")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GrowthPlan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private User employee;

    @ManyToOne
    @JoinColumn(name = "mentor_id")
    private User mentor;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String goals;

    @Column(name = "action_items", columnDefinition = "TEXT", nullable = false)
    private String actionItems;

    @Column(name = "review_date")
    private LocalDate reviewDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
