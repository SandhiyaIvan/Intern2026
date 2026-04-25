package com.example.backend.repository;
import java.util.*;
import com.example.backend.model.ProductBehavior;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductBehaviorRepository extends JpaRepository<ProductBehavior, Long> {
     Optional<ProductBehavior> findByProduct_ProductId(Long productId);
}