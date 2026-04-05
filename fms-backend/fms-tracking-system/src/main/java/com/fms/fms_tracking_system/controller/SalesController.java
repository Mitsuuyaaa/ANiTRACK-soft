package com.fms.fms_tracking_system.controller;

import com.fms.fms_tracking_system.dto.*;
import com.fms.fms_tracking_system.model.SalesRecord;
import com.fms.fms_tracking_system.service.SalesService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/sales")
@RequiredArgsConstructor
public class SalesController {

    private final SalesService salesService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<SalesRecord>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(salesService.getAll()));
    }

    @GetMapping("/range")
    public ResponseEntity<ApiResponse<List<SalesRecord>>> getByRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to) {
        return ResponseEntity.ok(ApiResponse.ok(salesService.getByDateRange(from, to)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<SalesRecord>> recordSale(
            @Valid @RequestBody SalesRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(ApiResponse.ok("Sale recorded",
                salesService.recordSale(request, userDetails.getUsername())));
    }
}