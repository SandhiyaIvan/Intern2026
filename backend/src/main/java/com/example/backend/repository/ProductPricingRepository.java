package com.example.backend.repository;

import com.example.backend.model.ProductPricing;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.*;

public interface ProductPricingRepository
        extends JpaRepository<ProductPricing, Long> {

    Optional<ProductPricing> findByProduct_ProductId(Long productId);
    List<ProductPricing> findByPricingPlan(String pricingPlan);
}