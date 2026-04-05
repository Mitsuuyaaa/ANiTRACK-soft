package com.fms.fms_tracking_system.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class SalesRequest {
    @NotNull
    private Long productId;

    @NotNull
    @DecimalMin(value = "0.01", message = "Quantity must be greater than 0")
    private BigDecimal quantity;

    private String notes;
}