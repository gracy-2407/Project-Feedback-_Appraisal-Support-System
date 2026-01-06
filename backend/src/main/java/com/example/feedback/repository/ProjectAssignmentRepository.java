package com.example.feedback.repository;

import com.example.feedback.model.ProjectAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectAssignmentRepository extends JpaRepository<ProjectAssignment, Long> {
    List<ProjectAssignment> findByEmployeeId(Long employeeId);

    List<ProjectAssignment> findByProjectId(Long projectId);
}
