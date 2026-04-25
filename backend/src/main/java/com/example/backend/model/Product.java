package com.example.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "product")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "product_id")
    private Long productId;

    @Column(name = "product_line_name", nullable = false)
    private String productLineName;

    @Column(name = "product_line_code", nullable = false, unique = true)
    private String productLineCode;

    @Column(name = "product_line_description")
    private String productLineDescription;

    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private Status status = Status.DRAFT;

    @Column(name = "version")
    private Integer version = 1;

    @Column(name = "effective_start_date")
    private LocalDate effectiveStartDate;

    @Column(name = "effective_end_date")
    private LocalDate effectiveEndDate;

    @Column(name = "created_by")
    private String createdBy;

    @Column(name = "created_date")
    private LocalDateTime createdDate;

    @Column(name = "last_updated_by")
    private String lastUpdatedBy;

    @Column(name = "last_updated_date")
    private LocalDateTime lastUpdatedDate;

    public enum Status {
        DRAFT, ACTIVE, RETIRED
    }

    public Long getProductId() {
        return productId;
    }

    public void setProductLineName(String productLineName) {
        this.productLineName = productLineName;
    }

    public void setProductLineCode(String productLineCode) {
        this.productLineCode = productLineCode;
    }

    public void setProductLineDescription(String productLineDescription) {
        this.productLineDescription = productLineDescription;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    public void setVersion(Integer version) {
        this.version = version;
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

    public void setEffectiveStartDate(LocalDate effectiveStartDate2) {
        this.effectiveStartDate = effectiveStartDate2;
    }

    public void setEffectiveEndDate(LocalDate effectiveEndDate2) {
        this.effectiveEndDate = effectiveEndDate2;
    }

    public String getProductLineName() {
        return productLineName;
    }

    public String getProductLineCode() {
        return productLineCode;
    }

    public String getProductLineDescription() {
        return productLineDescription;
    }

    public Status getStatus() {
        return status;
    }

    public Integer getVersion() {
        return version;
    }

    public LocalDate getEffectiveStartDate() {
        return effectiveStartDate;
    }

    public LocalDate getEffectiveEndDate() {
        return effectiveEndDate;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public LocalDateTime getCreatedDate() {
        return createdDate;
    }

    public String getLastUpdatedBy() {
        return lastUpdatedBy;
    }

    public LocalDateTime getLastUpdatedDate() {
        return lastUpdatedDate;
    }

}