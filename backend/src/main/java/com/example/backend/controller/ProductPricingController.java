package com.example.backend.controller;

import com.example.backend.dto.*;
import com.example.backend.service.PricingService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pricing-plans")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductPricingController {

    private final PricingService pricingService;

    public ProductPricingController(PricingService pricingService) {
        this.pricingService = pricingService;
    }

    @PostMapping("/create")
    public ResponseEntity<PricingResponse> createPricingPlan(
            @RequestBody PricingPlanRequest request) {
        return ResponseEntity.ok(pricingService.createPricingPlan(request));
    }

    @PutMapping("/update/{pricingPlanId}")
    public ResponseEntity<PricingResponse> updatePricingPlan(
            @PathVariable Long pricingPlanId,
            @RequestBody UpdatePricingPlanReq request) {
        return ResponseEntity.ok(pricingService.updatePricingPlan(pricingPlanId, request));
    }

    @DeleteMapping("/delete/{pricingPlanId}")
    public ResponseEntity<Void> deletePricingPlan(@PathVariable Long pricingPlanId) {
        pricingService.deletePricingPlan(pricingPlanId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<PricingDetailResponse>> getAllPricingPlans() {
        return ResponseEntity.ok(pricingService.getAllPricingPlans());
    }

    @GetMapping("/{pricingPlanId}")
    public ResponseEntity<PricingDetailResponse> getPricingPlan(
            @PathVariable Long pricingPlanId) {
        return ResponseEntity.ok(pricingService.getPricingPlanById(pricingPlanId));
    }
}