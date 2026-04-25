package com.example.backend.repository;
import java.util.*;
import com.example.backend.model.ProductBusinessContext;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductBusinessContextRepository extends JpaRepository<ProductBusinessContext, Long> {
    Optional<ProductBusinessContext> findByProduct_ProductId(Long productId);
}