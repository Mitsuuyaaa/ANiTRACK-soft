package com.fms.fms_tracking_system.repository;

import com.fms.fms_tracking_system.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByActiveTrue();
    List<Product> findByCategoryIgnoreCase(String category);
    boolean existsByNameIgnoreCase(String name);
}