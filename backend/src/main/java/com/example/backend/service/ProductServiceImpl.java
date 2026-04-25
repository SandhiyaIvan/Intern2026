package com.example.backend.service;

import com.example.backend.dto.CreateProductRequest;
import com.example.backend.dto.ProductDetailsResponse;
import com.example.backend.dto.UpdateProductRequest;
import com.example.backend.dto.ProductResponse;
import com.example.backend.model.Product;
import com.example.backend.model.ProductBehavior;
import com.example.backend.model.ProductBusinessContext;
import com.example.backend.repository.ProductRepository;
import com.example.backend.repository.ProductBehaviorRepository;
import com.example.backend.repository.ProductBusinessContextRepository;
import com.example.backend.model.ProductPricing;
import com.example.backend.repository.ProductPricingRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import java.time.LocalDateTime;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepo;
    private final ProductBehaviorRepository behaviorRepo;
    private final ProductBusinessContextRepository contextRepo;
    private final ProductPricingRepository pricingRepo;

    public ProductServiceImpl(
            ProductRepository productRepo,
            ProductBehaviorRepository behaviorRepo,
            ProductBusinessContextRepository contextRepo,
            ProductPricingRepository pricingRepo) {

        this.productRepo = productRepo;
        this.behaviorRepo = behaviorRepo;
        this.contextRepo = contextRepo;
        this.pricingRepo = pricingRepo;
    }

    @Override
    public ProductResponse createProduct(CreateProductRequest req) {

        LocalDateTime now = LocalDateTime.now();

        Product product = new Product();
        product.setProductLineName(req.productLineName);
        product.setProductLineCode(req.productLineCode);
        product.setProductLineDescription(req.productLineDescription);
        product.setCreatedBy(req.employeeId);
        product.setLastUpdatedBy(req.employeeId);
        product.setCreatedDate(now);
        product.setLastUpdatedDate(now);
        product.setEffectiveStartDate(req.effectiveStartDate);
        product.setEffectiveEndDate(req.effectiveEndDate);

        productRepo.save(product);

        ProductBehavior behavior = new ProductBehavior();
        behavior.setProduct(product);
        behavior.setIsUsageBased(req.isUsageBased);
        behavior.setIsVolumeBased(req.isVolumeBased);
        behavior.setIsTiered(req.isTiered);
        behavior.setDiscountApplicable(req.discountApplicable);
        behavior.setRefundAllowed(req.refundAllowed);
        behavior.setIsProrated(req.isProrated);
        behavior.setIsInterpolation(req.isInterpolation);
        behavior.setIsAutoRenewal(req.isAutoRenewal);

        behaviorRepo.save(behavior);

        ProductBusinessContext context = new ProductBusinessContext();
        context.setProduct(product);
        context.setProductPortfolio(req.productPortfolio);
        context.setBusinessUnit(req.businessUnit);
        context.setBusinessModel(req.businessModel);
        context.setProductLineCategory(req.productLineCategory);
        context.setCreatedDate(now);
        context.setLastUpdatedDate(now);

        contextRepo.save(context);

        ProductPricing pricing = new ProductPricing();
        pricing.setProduct(product); // FK
        pricing.setCurrency(req.currency);
        pricing.setAssetLevel(req.assetLevel);
        pricing.setPricingPlan(req.pricingPlan);

        pricingRepo.save(pricing);

        return new ProductResponse(product.getProductId(), "PRODUCT_CREATED");
    }

    @Override
    public ProductResponse updateProduct(Long productId, UpdateProductRequest req) {

        LocalDateTime now = LocalDateTime.now();

        // 1️⃣ Product
        Product product = productRepo.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        product.setProductLineName(req.productLineName);
        product.setProductLineDescription(req.productLineDescription);
        product.setEffectiveEndDate(req.effectiveEndDate);
        product.setLastUpdatedBy(req.employeeId);
        product.setLastUpdatedDate(now);
        product.setVersion(product.getVersion() + 1);

        productRepo.save(product);

        // 2️⃣ Business Context
        ProductBusinessContext context = contextRepo.findByProduct_ProductId(productId)
                .orElseThrow(() -> new RuntimeException("Business context not found"));

        context.setProductPortfolio(req.productPortfolio);
        context.setBusinessUnit(req.businessUnit);
        context.setBusinessModel(req.businessModel);
        context.setProductLineCategory(req.productLineCategory);
        context.setLastUpdatedDate(now);

        contextRepo.save(context);

        // 3️⃣ Pricing
        ProductPricing pricing = pricingRepo.findByProduct_ProductId(productId)
                .orElseThrow(() -> new RuntimeException("Pricing not found"));

        pricing.setCurrency(req.currency);
        pricing.setAssetLevel(req.assetLevel);
        pricing.setPricingPlan(req.pricingPlan);

        pricingRepo.save(pricing);

        // 4️⃣ Behavior
        ProductBehavior behavior = behaviorRepo.findByProduct_ProductId(productId)
                .orElseThrow(() -> new RuntimeException("Behavior not found"));

        behavior.setIsUsageBased(req.isUsageBased);
        behavior.setIsVolumeBased(req.isVolumeBased);
        behavior.setIsTiered(req.isTiered);
        behavior.setDiscountApplicable(req.discountApplicable);
        behavior.setRefundAllowed(req.refundAllowed);
        behavior.setIsProrated(req.isProrated);
        behavior.setIsInterpolation(req.isInterpolation);
        behavior.setIsAutoRenewal(req.isAutoRenewal);

        behaviorRepo.save(behavior);

        return new ProductResponse(productId, "PRODUCT_UPDATED");
    }

    @Override
    public void deleteProduct(Long productId) {
        productRepo.deleteById(productId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProductDetailsResponse> getAllProducts() {

        return productRepo.findAll().stream().map(product -> {
            ProductDetailsResponse dto = new ProductDetailsResponse();

            dto.productId = product.getProductId();
            dto.productLineName = product.getProductLineName();
            dto.productLineCode = product.getProductLineCode();
            dto.productLineDescription = product.getProductLineDescription();
            dto.effectiveStartDate = product.getEffectiveStartDate();
            dto.effectiveEndDate = product.getEffectiveEndDate();
            dto.version = product.getVersion();
            dto.status = product.getStatus().name();

            contextRepo.findByProduct_ProductId(product.getProductId())
                    .ifPresent(ctx -> {
                        dto.productPortfolio = ctx.getProductPortfolio();
                        dto.businessUnit = ctx.getBusinessUnit();
                        dto.businessModel = ctx.getBusinessModel();
                        dto.productLineCategory = ctx.getProductLineCategory();
                    });

            pricingRepo.findByProduct_ProductId(product.getProductId())
                    .ifPresent(p -> {
                        dto.currency = p.getCurrency();
                        dto.assetLevel = p.getAssetLevel();
                        dto.pricingPlan = p.getPricingPlan();});

            behaviorRepo.findByProduct_ProductId(product.getProductId())
                    .ifPresent(b -> {
                        dto.isUsageBased = b.getIsUsageBased();
                        dto.isVolumeBased = b.getIsVolumeBased();
                        dto.isTiered = b.getIsTiered();
                        dto.discountApplicable = b.getDiscountApplicable();
                        dto.refundAllowed = b.getRefundAllowed();
                        dto.isProrated = b.getIsProrated();
                        dto.isInterpolation = b.getIsInterpolation();
                        dto.isAutoRenewal = b.getIsAutoRenewal();
                    });

            return dto;
        }).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public ProductDetailsResponse getProductById(Long productId) {

        Product product = productRepo.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        ProductDetailsResponse dto = new ProductDetailsResponse();

        dto.productId = productId;
        dto.productLineName = product.getProductLineName();
        dto.productLineCode = product.getProductLineCode();
        dto.productLineDescription = product.getProductLineDescription();
        dto.effectiveStartDate = product.getEffectiveStartDate();
        dto.effectiveEndDate = product.getEffectiveEndDate();
        dto.version = product.getVersion();
        dto.status = product.getStatus().name();

        contextRepo.findByProduct_ProductId(productId)
                .ifPresent(ctx -> {
                    dto.productPortfolio = ctx.getProductPortfolio();
                    dto.businessUnit = ctx.getBusinessUnit();
                    dto.businessModel = ctx.getBusinessModel();
                    dto.productLineCategory = ctx.getProductLineCategory();
                });

        pricingRepo.findByProduct_ProductId(productId)
                .ifPresent(p -> {
                    dto.currency = p.getCurrency();
                    dto.assetLevel = p.getAssetLevel();
                    dto.pricingPlan = p.getPricingPlan();
                });

        behaviorRepo.findByProduct_ProductId(productId)
                .ifPresent(b -> {
                    dto.isUsageBased = b.getIsUsageBased();
                    dto.isVolumeBased = b.getIsVolumeBased();
                    dto.isTiered = b.getIsTiered();
                    dto.discountApplicable = b.getDiscountApplicable();
                    dto.refundAllowed = b.getRefundAllowed();
                    dto.isProrated = b.getIsProrated();
                    dto.isInterpolation = b.getIsInterpolation();
                    dto.isAutoRenewal = b.getIsAutoRenewal();
                });

        return dto;
    }
}
