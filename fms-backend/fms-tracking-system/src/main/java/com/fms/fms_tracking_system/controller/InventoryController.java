package com.fms.fms_tracking_system.controller;

import com.fms.fms_tracking_system.dto.*;
import com.fms.fms_tracking_system.model.Inventory;
import com.fms.fms_tracking_system.service.InventoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
public class InventoryController {

    private final InventoryService inventoryService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Inventory>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(inventoryService.getAll()));
    }

    @GetMapping("/low-stock")
    public ResponseEntity<ApiResponse<List<Inventory>>> getLowStock() {
        return ResponseEntity.ok(ApiResponse.ok(inventoryService.getLowStock()));
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<ApiResponse<Inventory>> getByProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(ApiResponse.ok(inventoryService.getByProductId(productId)));
    }

    @PatchMapping("/adjust")
    public ResponseEntity<ApiResponse<Inventory>> adjust(@Valid @RequestBody InventoryAdjustRequest request) {
        return ResponseEntity.ok(ApiResponse.ok("Inventory adjusted", inventoryService.adjust(request)));
    }
}