package com.yearplan.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.yearplan.demo.entity.YearPlan;

public interface YearPlanRepository extends JpaRepository<YearPlan, Integer> {
}
