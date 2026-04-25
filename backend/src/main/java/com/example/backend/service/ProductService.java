package com.example.backend.service;

import com.example.backend.dto.CreateProductRequest;
import com.example.backend.dto.ProductDetailsResponse;
import com.example.backend.dto.UpdateProductRequest;
import com.example.backend.dto.ProductResponse;

import java.util.*;


public interface ProductService {

    ProductResponse createProduct(CreateProductRequest request);
    
    List<ProductDetailsResponse> getAllProducts();

    ProductDetailsResponse getProductById(Long productId);

    ProductResponse updateProduct(Long productId, UpdateProductRequest request);

    void deleteProduct(Long productId);
}