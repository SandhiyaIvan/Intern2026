package com.example.backend.dto;

import java.time.LocalDate;

public class UpdateProductRequest extends CreateProductRequest {
    
    public String productLineName;
    public String productLineCode;
    public String productLineDescription;

    public String productPortfolio;
    public String businessUnit;
    public String businessModel;
    public String productLineCategory;

    public String currency;
    public String assetLevel;
    public String pricingPlan;

    public LocalDate effectiveStartDate;
    public LocalDate effectiveEndDate;

    public Boolean isUsageBased;
    public Boolean isVolumeBased;
    public Boolean isTiered;
    public Boolean discountApplicable;
    public Boolean refundAllowed;
    public Boolean isProrated;
    public Boolean isInterpolation;
    public Boolean isAutoRenewal;

    public String employeeId;
}