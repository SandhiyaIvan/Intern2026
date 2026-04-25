package com.example.backend.dto;

public class PricingResponse {

    private Long pricingPlanId;
    private String message;

    public PricingResponse(Long pricingPlanId, String message) {
        this.pricingPlanId = pricingPlanId;
        this.message = message;
    }

    public Long getPricingPlanId() {
        return pricingPlanId;
    }

    public String getMessage() {
        return message;
    }
}