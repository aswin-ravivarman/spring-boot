package com.yearplan.demo;
import com.yearplan.demo.entity.YearPlan;
import com.yearplan.demo.repository.YearPlanRepository;
import org.springframework.stereotype.Service;

@Service
public class YearPlanService {

    private final YearPlanRepository repository;

    public YearPlanService(YearPlanRepository repository) {
        this.repository = repository;
    }

    public YearPlan getYearPlan() {
        return repository.findById(1).orElseGet(() -> {
            YearPlan plan = new YearPlan();
            plan.setId(1);
            return repository.save(plan);
        });
    }

    public YearPlan saveYearPlan(YearPlan plan) {
        plan.setId(1); 
        return repository.save(plan);
    }

    public void deleteYearPlan() {
        repository.deleteById(1);
    }
}