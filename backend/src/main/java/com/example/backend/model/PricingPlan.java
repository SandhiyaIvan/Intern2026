package com.example.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "product_pricing_plan")
public class PricingPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "pricing_plan_id")
    private Long pricingPlanId;

    @Column(name = "pricing_plan_name", nullable = false)
    private String pricingPlanName;

    @Column(name = "customer_account_id", nullable = false)
    private String customerAccountId;

    @Column(name = "product_line", nullable = false)
    private String productLine;

    @Column(name = "business_model", nullable = false)
    private String businessModel;

    @Column(name = "billing_charges_category", nullable = false)
    private String billingChargesCategory;

    @Column(name = "billing_term", nullable = false)
    private String billingTerm;

    @Column(name = "asset_level", nullable = false)
    private String assetLevel;

    @Column(name = "pricing_currency", nullable = false)
    private String pricingCurrency;

    @Column(name = "pricing_model", nullable = false)
    private String pricingModel;

    @Column(name = "plan_start_date", nullable = false)
    private LocalDate planStartDate;

    @Column(name = "plan_end_date", nullable = false)
    private LocalDate planEndDate;

    @Column(name = "version")
    private Integer version = 1;

    @Column(name = "status")
    private String status = "DRAFT";

    @Column(name = "created_by")
    private String createdBy;

    @Column(name = "created_date")
    private LocalDateTime createdDate;

    @Column(name = "last_updated_by")
    private String lastUpdatedBy;

    @Column(name = "last_updated_date")
    private LocalDateTime lastUpdatedDate;

    /* ===== Getters & Setters ===== */

    public Long getPricingPlanId() {
        return pricingPlanId;
    }

    public String getPricingPlanName() {
        return pricingPlanName;
    }

    public void setPricingPlanName(String pricingPlanName) {
        this.pricingPlanName = pricingPlanName;
    }

    public String getCustomerAccountId() {
        return customerAccountId;
    }

    public void setCustomerAccountId(String customerAccountId) {
        this.customerAccountId = customerAccountId;
    }

    public String getProductLine() {
        return productLine;
    }

    public void setProductLine(String productLine) {
        this.productLine = productLine;
    }

    public String getBusinessModel() {
        return businessModel;
    }

    public void setBusinessModel(String businessModel) {
        this.businessModel = businessModel;
    }

    public String getBillingChargesCategory() {
        return billingChargesCategory;
    }

    public void setBillingChargesCategory(String billingChargesCategory) {
        this.billingChargesCategory = billingChargesCategory;
    }

    public String getBillingTerm() {
        return billingTerm;
    }

    public void setBillingTerm(String billingTerm) {
        this.billingTerm = billingTerm;
    }

    public String getAssetLevel() {
        return assetLevel;
    }

    public void setAssetLevel(String assetLevel) {
        this.assetLevel = assetLevel;
    }

    public String getPricingCurrency() {
        return pricingCurrency;
    }

    public void setPricingCurrency(String pricingCurrency) {
        this.pricingCurrency = pricingCurrency;
    }

    public String getPricingModel() {
        return pricingModel;
    }

    public void setPricingModel(String pricingModel) {
        this.pricingModel = pricingModel;
    }

    public LocalDate getPlanStartDate() {
        return planStartDate;
    }

    public void setPlanStartDate(LocalDate planStartDate) {
        this.planStartDate = planStartDate;
    }

    public LocalDate getPlanEndDate() {
        return planEndDate;
    }

    public void setPlanEndDate(LocalDate planEndDate) {
        this.planEndDate = planEndDate;
    }

    public Integer getVersion() {
        return version;
    }

    public void setVersion(Integer version) {
        this.version = version;
    }

    public String getStatus() {
        return status;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }

    public void setCreatedDate(LocalDateTime createdDate) {
        this.createdDate = createdDate;
    }

    public void setLastUpdatedBy(String lastUpdatedBy) {
        this.lastUpdatedBy = lastUpdatedBy;
    }

    public void setLastUpdatedDate(LocalDateTime lastUpdatedDate) {
        this.lastUpdatedDate = lastUpdatedDate;
    }
}