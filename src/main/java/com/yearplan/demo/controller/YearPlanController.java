package com.yearplan.demo.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.yearplan.demo.entity.YearPlan;
import com.yearplan.demo.repository.YearPlanRepository;

@RestController
@RequestMapping("/api/yearplan")
@CrossOrigin(origins = "http://localhost:3000")
public class YearPlanController {

    @Autowired
    private YearPlanRepository repository;

    @GetMapping
    public ResponseEntity<List<YearPlan>> getAllPlans() {
        List<YearPlan> plans = repository.findAll();
        return ResponseEntity.ok(plans);
    }

    @GetMapping("/{id}")
    public ResponseEntity<YearPlan> getPlanById(@PathVariable Integer id) {
        Optional<YearPlan> plan = repository.findById(id);
        return plan.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<YearPlan> savePlan(@RequestBody YearPlan plan) {
        YearPlan savedPlan = repository.save(plan);
        return ResponseEntity.ok(savedPlan);
    }

    @PutMapping("/{id}")
    public ResponseEntity<YearPlan> updatePlan(@PathVariable Integer id, @RequestBody YearPlan planDetails) {
        Optional<YearPlan> existing = repository.findById(id);
        if (existing.isPresent()) {
            YearPlan plan = existing.get();
            if (planDetails.getAchievements() != null) {
                plan.setAchievements(planDetails.getAchievements());
            }
            if (planDetails.getPending() != null) {
                plan.setPending(planDetails.getPending());
            }
            if (planDetails.getGoals() != null) {
                plan.setGoals(planDetails.getGoals());
            }
            YearPlan updatedPlan = repository.save(plan);
            return ResponseEntity.ok(updatedPlan);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePlan(@PathVariable Integer id) {
        Optional<YearPlan> plan = repository.findById(id);
        if (plan.isPresent()) {
            repository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
