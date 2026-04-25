package com.example.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "product_business_context")
public class ProductBusinessContext {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "context_id")
    private Long contextId;

    @ManyToOne(optional = false)
    @JoinColumn(name = "product_id")
    private Product product;

    @Column(name = "product_portfolio")
    private String productPortfolio;

    @Column(name = "business_unit")
    private String businessUnit;

    @Column(name = "business_model")
    private String businessModel;

    @Column(name = "product_line_category")
    private String productLineCategory;

    @Column(name = "created_date")
    private LocalDateTime createdDate;

    @Column(name = "last_updated_date")
    private LocalDateTime lastUpdatedDate;

    // Getters & Setters

    public void setProduct(Product product) {
        this.product = product;
    }

    public void setProductPortfolio(String productPortfolio) {
        this.productPortfolio = productPortfolio;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setBusinessModel(String businessModel) {
        this.businessModel = businessModel;
    }

    public void setProductLineCategory(String productLineCategory) {
        this.productLineCategory = productLineCategory;
    }

    public void setCreatedDate(LocalDateTime createdDate) {
        this.createdDate = createdDate;
    }

    public void setLastUpdatedDate(LocalDateTime lastUpdatedDate) {
        this.lastUpdatedDate = lastUpdatedDate;
    }

    public String getProductPortfolio() {
        return productPortfolio;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getBusinessModel() {
        return businessModel;
    }

    public String getProductLineCategory() {
        return productLineCategory;
    }

    public LocalDateTime getCreatedDate() {
        return createdDate;
    }

    public LocalDateTime getLastUpdatedDate() {
        return lastUpdatedDate;
    }
}