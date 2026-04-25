package com.example.backend.dto;

import java.time.LocalDate;

public class PricingDetailResponse {

    public Long pricingPlanId;
    public String pricingPlanName;
    public String customerAccountId;
    public String productLine;
    public String businessModel;
    public String billingChargesCategory;
    public String billingTerm;
    public String assetLevel;
    public String pricingCurrency;
    public String pricingModel;
    public LocalDate planStartDate;
    public LocalDate planEndDate;
    public Integer version;
    public String status;
}