package com.example.feedback.repository;

import com.example.feedback.model.FeedbackPeriod;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FeedbackPeriodRepository extends JpaRepository<FeedbackPeriod, Long> {
    List<FeedbackPeriod> findByProjectId(Long projectId);
}
