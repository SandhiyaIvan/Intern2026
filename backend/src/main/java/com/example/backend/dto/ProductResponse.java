package com.example.backend.dto;

public class ProductResponse {

    private Long productId;
    private String message;

    public ProductResponse(Long productId, String message) {
        this.productId = productId;
        this.message = message;
    }

    public Long getProductId() {
        return productId;
    }

    public String getMessage() {
        return message;
    }
}