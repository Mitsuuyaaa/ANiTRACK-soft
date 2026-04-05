package com.fms.fms_tracking_system.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class ProductRequest {
    @NotBlank
    @Size(max = 100)
    private String name;

    private String description;

    @NotBlank
    private String category;

    @NotBlank
    private String unit;

    @NotNull
    @DecimalMin("0.00")
    private BigDecimal price;
}