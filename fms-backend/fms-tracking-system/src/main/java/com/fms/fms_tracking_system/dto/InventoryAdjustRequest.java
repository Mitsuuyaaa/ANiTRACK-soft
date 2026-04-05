package com.fms.fms_tracking_system.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class InventoryAdjustRequest {
    @NotNull
    private Long productId;

    @NotNull
    private BigDecimal quantityChange;

    private BigDecimal reorderLevel;
}