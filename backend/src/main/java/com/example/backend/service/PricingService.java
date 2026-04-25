package com.example.backend.service;

import com.example.backend.dto.*;
import java.util.List;

public interface PricingService {

    PricingResponse createPricingPlan(PricingPlanRequest request);

    PricingResponse updatePricingPlan(Long pricingPlanId, UpdatePricingPlanReq request);

    void deletePricingPlan(Long pricingPlanId);

    List<PricingDetailResponse> getAllPricingPlans();

    PricingDetailResponse getPricingPlanById(Long pricingPlanId);
}