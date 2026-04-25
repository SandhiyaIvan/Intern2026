package com.example.backend.service;

import com.example.backend.dto.*;
import com.example.backend.model.PricingPlan;
import com.example.backend.model.ProductPricing;
import com.example.backend.repository.PricingPlanRepository;
import com.example.backend.repository.ProductPricingRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class PricingServiceImpl implements PricingService {

    private final PricingPlanRepository pricingRepo;
    private final ProductPricingRepository productPricingRepository;

    public PricingServiceImpl(
            PricingPlanRepository pricingRepo,
            ProductPricingRepository productPricingRepository) {
        this.pricingRepo = pricingRepo;
        this.productPricingRepository = productPricingRepository;
    }

    @Override
    public PricingResponse createPricingPlan(PricingPlanRequest req) {

        LocalDateTime now = LocalDateTime.now();

        PricingPlan plan = new PricingPlan();
        plan.setPricingPlanName(req.pricingPlanName);
        plan.setCustomerAccountId(req.customerAccountId);
        plan.setProductLine(req.productLine);
        plan.setBusinessModel(req.businessModel);
        plan.setBillingChargesCategory(req.billingChargesCategory);
        plan.setBillingTerm(req.billingTerm);
        plan.setAssetLevel(req.assetLevel);
        plan.setPricingCurrency(req.pricingCurrency);
        plan.setPricingModel(req.pricingModel);
        plan.setPlanStartDate(req.planStartDate);
        plan.setPlanEndDate(req.planEndDate);
        plan.setCreatedBy(req.employeeId);
        plan.setLastUpdatedBy(req.employeeId);
        plan.setCreatedDate(now);
        plan.setLastUpdatedDate(now);

        pricingRepo.save(plan);

        return new PricingResponse(plan.getPricingPlanId(), "PRICING_PLAN_CREATED");
    }

    @Override
    public PricingResponse updatePricingPlan(Long pricingPlanId, UpdatePricingPlanReq req) {

        PricingPlan plan = pricingRepo.findById(pricingPlanId)
                .orElseThrow(() -> new RuntimeException("Pricing Plan not found"));

        plan.setPricingPlanName(req.pricingPlanName);
        plan.setCustomerAccountId(req.customerAccountId);
        plan.setProductLine(req.productLine);
        plan.setBusinessModel(req.businessModel);
        plan.setBillingChargesCategory(req.billingChargesCategory);
        plan.setBillingTerm(req.billingTerm);
        plan.setAssetLevel(req.assetLevel);
        plan.setPricingCurrency(req.pricingCurrency);
        plan.setPricingModel(req.pricingModel);
        plan.setPlanEndDate(req.planEndDate);
        plan.setLastUpdatedBy(req.employeeId);
        plan.setLastUpdatedDate(LocalDateTime.now());
        plan.setVersion(plan.getVersion() + 1);

        pricingRepo.save(plan);

        return new PricingResponse(pricingPlanId, "PRICING_PLAN_UPDATED");
    }

    @Override
    @Transactional
    public void deletePricingPlan(Long pricingPlanId) {

        // 1. Fetch pricing plan
        PricingPlan plan = pricingRepo.findById(pricingPlanId)
                .orElseThrow(() -> new RuntimeException("Pricing Plan not found"));

        String pricingPlanName = plan.getPricingPlanName();

        // 2. Find all product_pricing entries using this pricing plan
        List<ProductPricing> productPricings = productPricingRepository.findByPricingPlan(pricingPlanName);

        // 3. Detach pricing plan from products
        for (ProductPricing pp : productPricings) {
            pp.setPricingPlan(null);
        }

        // 4. Delete pricing plan
        pricingRepo.delete(plan);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PricingDetailResponse> getAllPricingPlans() {
        return pricingRepo.findAll().stream().map(this::mapToDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PricingDetailResponse getPricingPlanById(Long pricingPlanId) {
        return pricingRepo.findById(pricingPlanId)
                .map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("Pricing Plan not found"));
    }

    private PricingDetailResponse mapToDto(PricingPlan plan) {
        PricingDetailResponse dto = new PricingDetailResponse();
        dto.pricingPlanId = plan.getPricingPlanId();
        dto.pricingPlanName = plan.getPricingPlanName();
        dto.customerAccountId = plan.getCustomerAccountId();
        dto.productLine = plan.getProductLine();
        dto.businessModel = plan.getBusinessModel();
        dto.billingChargesCategory = plan.getBillingChargesCategory();
        dto.billingTerm = plan.getBillingTerm();
        dto.assetLevel = plan.getAssetLevel();
        dto.pricingCurrency = plan.getPricingCurrency();
        dto.pricingModel = plan.getPricingModel();
        dto.planStartDate = plan.getPlanStartDate();
        dto.planEndDate = plan.getPlanEndDate();
        dto.version = plan.getVersion();
        dto.status = plan.getStatus();
        return dto;
    }
}