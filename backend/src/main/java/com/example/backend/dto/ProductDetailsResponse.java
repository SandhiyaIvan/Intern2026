package com.example.backend.dto;

import java.time.LocalDate;

public class ProductDetailsResponse {

    public Long productId;

    // Product
    public String productLineName;
    public String productLineCode;
    public String productLineDescription;
    public LocalDate effectiveStartDate;
    public LocalDate effectiveEndDate;
    public Integer version;
    public String status;

    // Business Context
    public String productPortfolio;
    public String businessUnit;
    public String businessModel;
    public String productLineCategory;

    // Pricing
    public String currency;
    public String assetLevel;
    public String pricingPlan;

    // Behavior
    public Boolean isUsageBased;
    public Boolean isVolumeBased;
    public Boolean isTiered;
    public Boolean discountApplicable;
    public Boolean refundAllowed;
    public Boolean isProrated;
    public Boolean isInterpolation;
    public Boolean isAutoRenewal;
}