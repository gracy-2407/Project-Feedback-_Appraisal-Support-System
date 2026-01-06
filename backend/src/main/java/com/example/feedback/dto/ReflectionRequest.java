package com.example.feedback.dto;

import lombok.Data;

@Data
public class ReflectionRequest {
    private Long feedbackId;
    private String reflectionText;
    private String learningOutcomes;
}
