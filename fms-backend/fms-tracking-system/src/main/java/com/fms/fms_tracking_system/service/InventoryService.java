package com.fms.fms_tracking_system.service;

import com.fms.fms_tracking_system.dto.InventoryAdjustRequest;
import com.fms.fms_tracking_system.exception.InsufficientStockException;
import com.fms.fms_tracking_system.exception.ResourceNotFoundException;
import com.fms.fms_tracking_system.model.Inventory;
import com.fms.fms_tracking_system.repository.InventoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final InventoryRepository inventoryRepository;

    public List<Inventory> getAll() {
        return inventoryRepository.findAll();
    }

    public List<Inventory> getLowStock() {
        return inventoryRepository.findLowStockItems();
    }

    public Inventory getByProductId(Long productId) {
        return inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Inventory not found for product: " + productId));
    }

    @Transactional
    public Inventory adjust(InventoryAdjustRequest request) {
        Inventory inventory = getByProductId(request.getProductId());
        BigDecimal newQty = inventory.getQuantity().add(request.getQuantityChange());

        if (newQty.compareTo(BigDecimal.ZERO) < 0)
            throw new InsufficientStockException(
                    "Insufficient stock for product: " + request.getProductId());

        inventory.setQuantity(newQty);

        if (request.getQuantityChange().compareTo(BigDecimal.ZERO) > 0)
            inventory.setLastRestocked(LocalDateTime.now());

        if (request.getReorderLevel() != null)
            inventory.setReorderLevel(request.getReorderLevel());

        return inventoryRepository.save(inventory);
    }

    @Transactional
    public void deductStock(Long productId, BigDecimal quantity) {
        Inventory inventory = getByProductId(productId);
        if (inventory.getQuantity().compareTo(quantity) < 0)
            throw new InsufficientStockException(
                    "Insufficient stock for product: " + productId);
        inventory.setQuantity(inventory.getQuantity().subtract(quantity));
        inventoryRepository.save(inventory);
    }
}