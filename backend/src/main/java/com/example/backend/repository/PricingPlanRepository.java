package com.example.backend.repository;

import com.example.backend.model.PricingPlan;
import org.springframework.data.jpa.repository.JpaRepository;


public interface PricingPlanRepository
        extends JpaRepository<PricingPlan, Long> {

    // Optional<PricingPlan> findByPricingPlan_PricingId(Long pricingPlanId);
}