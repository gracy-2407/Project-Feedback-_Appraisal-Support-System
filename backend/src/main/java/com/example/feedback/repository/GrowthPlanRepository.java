package com.example.feedback.repository;

import com.example.feedback.model.GrowthPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GrowthPlanRepository extends JpaRepository<GrowthPlan, Long> {
    List<GrowthPlan> findByEmployeeId(Long employeeId);
}
