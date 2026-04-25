package com.example.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "product_pricing")
public class ProductPricing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "pricing_id")
    private Long pricingId;

    @ManyToOne(optional = false)
    @JoinColumn(name = "product_id")
    private Product product;

    @Column(name = "currency")
    private String currency;

    @Column(name = "asset_level")
    private String assetLevel;

    @Column(name = "price_plan")
    private String pricingPlan;

    public void setProduct(Product product) {
        this.product = product;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public void setAssetLevel(String assetLevel) {
        this.assetLevel = assetLevel;
    }
    
    public void setPricingPlan(String pricingPlan) {
        this.pricingPlan = pricingPlan;
    }

    public String getCurrency() {
        return currency;
    }

    public String getAssetLevel() {
        return assetLevel;
    }
    public String getPricingPlan() {
        return pricingPlan;
    }
}