package com.example.feedback.dto;

import lombok.Data;

@Data
public class FeedbackRequest {
    private Long periodId;
    private Long employeeId;
    private Long projectId;
    private String strengths;
    private String areasOfImprovement;
    private String collaborationNotes;
    private String deliveryNotes;
}
