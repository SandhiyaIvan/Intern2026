package com.example.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "product_behavior")
public class ProductBehavior {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "behavior_id")
    private Long behaviorId;

    @ManyToOne(optional = false)
    @JoinColumn(name = "product_id")
    private Product product;

    @Column(name = "is_usage_based")
    private Boolean isUsageBased;

    @Column(name = "is_volume_based")
    private Boolean isVolumeBased;

    @Column(name = "is_tiered")
    private Boolean isTiered;

    @Column(name = "discount_applicable")
    private Boolean discountApplicable;

    @Column(name = "refund_allowed")
    private Boolean refundAllowed;

    @Column(name = "is_prorated")
    private Boolean isProrated;

    @Column(name = "is_interpolation")
    private Boolean isInterpolation;

    @Column(name = "is_auto_renewal")
    private Boolean isAutoRenewal;

    // Getters & Setters

    public void setProduct(Product product) {
        this.product = product;
    }

    public void setIsUsageBased(Boolean usageBased) {
        isUsageBased = usageBased;
    }

    public void setIsVolumeBased(Boolean volumeBased) {
        isVolumeBased = volumeBased;
    }

    public void setIsTiered(Boolean tiered) {
        isTiered = tiered;
    }

    public void setDiscountApplicable(Boolean discountApplicable) {
        this.discountApplicable = discountApplicable;
    }

    public void setRefundAllowed(Boolean refundAllowed) {
        this.refundAllowed = refundAllowed;
    }

    public void setIsProrated(Boolean prorated) {
        isProrated = prorated;
    }

    public void setIsInterpolation(Boolean interpolation) {
        isInterpolation = interpolation;
    }

    public void setIsAutoRenewal(Boolean autoRenewal) {
        isAutoRenewal = autoRenewal;
    }

    public Boolean getIsUsageBased() {
        return isUsageBased;
    }

    public Boolean getIsVolumeBased() {
        return isVolumeBased;
    }

    public Boolean getIsTiered() {
        return isTiered;
    }

    public Boolean getDiscountApplicable() {
        return discountApplicable;
    }

    public Boolean getRefundAllowed() {
        return refundAllowed;
    }

    public Boolean getIsProrated() {
        return isProrated;
    }

    public Boolean getIsInterpolation() {
        return isInterpolation;
    }

    public Boolean getIsAutoRenewal() {
        return isAutoRenewal;
    }
}