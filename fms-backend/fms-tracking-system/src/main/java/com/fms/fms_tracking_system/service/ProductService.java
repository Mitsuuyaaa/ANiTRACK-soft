package com.fms.fms_tracking_system.service;

import com.fms.fms_tracking_system.dto.ProductRequest;
import com.fms.fms_tracking_system.exception.ResourceNotFoundException;
import com.fms.fms_tracking_system.model.Inventory;
import com.fms.fms_tracking_system.model.Product;
import com.fms.fms_tracking_system.repository.InventoryRepository;
import com.fms.fms_tracking_system.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final InventoryRepository inventoryRepository;

    public List<Product> getAllActive() {
        return productRepository.findByActiveTrue();
    }

    public Product getById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }

    @Transactional
    public Product create(ProductRequest request) {
        if (productRepository.existsByNameIgnoreCase(request.getName()))
            throw new IllegalArgumentException("Product name already exists");

        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .category(request.getCategory())
                .unit(request.getUnit())
                .price(request.getPrice())
                .active(true)
                .build();
        Product saved = productRepository.save(product);

        Inventory inventory = Inventory.builder()
                .product(saved)
                .quantity(BigDecimal.ZERO)
                .reorderLevel(BigDecimal.TEN)
                .build();
        inventoryRepository.save(inventory);

        return saved;
    }

    @Transactional
    public Product update(Long id, ProductRequest request) {
        Product product = getById(id);
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setCategory(request.getCategory());
        product.setUnit(request.getUnit());
        product.setPrice(request.getPrice());
        return productRepository.save(product);
    }

    @Transactional
    public void deactivate(Long id) {
        Product product = getById(id);
        product.setActive(false);
        productRepository.save(product);
    }
}