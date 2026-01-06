package com.example.feedback.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class AssignmentRequest {
    private Long projectId;
    private Long employeeId;
    private LocalDate assignedAt;
}
