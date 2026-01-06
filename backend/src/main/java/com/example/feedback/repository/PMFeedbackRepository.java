package com.example.feedback.repository;

import com.example.feedback.model.PMFeedback;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PMFeedbackRepository extends JpaRepository<PMFeedback, Long> {
    List<PMFeedback> findByEmployeeId(Long employeeId);

    List<PMFeedback> findByProjectId(Long projectId);

    List<PMFeedback> findByReviewerId(Long reviewerId);
}
