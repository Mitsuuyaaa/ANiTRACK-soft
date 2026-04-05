package com.fms.fms_tracking_system.service;

import com.fms.fms_tracking_system.dto.SalesRequest;
import com.fms.fms_tracking_system.exception.ResourceNotFoundException;
import com.fms.fms_tracking_system.model.Product;
import com.fms.fms_tracking_system.model.SalesRecord;
import com.fms.fms_tracking_system.model.User;
import com.fms.fms_tracking_system.repository.ProductRepository;
import com.fms.fms_tracking_system.repository.SalesRecordRepository;
import com.fms.fms_tracking_system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SalesService {

    private final SalesRecordRepository salesRecordRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final InventoryService inventoryService;

    public List<SalesRecord> getAll() {
        return salesRecordRepository.findAll();
    }

    public List<SalesRecord> getByDateRange(LocalDateTime from, LocalDateTime to) {
        return salesRecordRepository.findBySaleDateBetween(from, to);
    }

    @Transactional
    public SalesRecord recordSale(SalesRequest request, String username) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Product not found: " + request.getProductId()));
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        inventoryService.deductStock(product.getId(), request.getQuantity());

        BigDecimal total = product.getPrice().multiply(request.getQuantity());

        SalesRecord record = SalesRecord.builder()
                .product(product)
                .user(user)
                .quantitySold(request.getQuantity())
                .unitPrice(product.getPrice())
                .totalAmount(total)
                .notes(request.getNotes())
                .build();

        return salesRecordRepository.save(record);
    }
}