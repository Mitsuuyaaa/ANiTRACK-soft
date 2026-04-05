package com.fms.fms_tracking_system.service;

import com.fms.fms_tracking_system.repository.InventoryRepository;
import com.fms.fms_tracking_system.repository.ProductRepository;
import com.fms.fms_tracking_system.repository.SalesRecordRepository;
import com.fms.fms_tracking_system.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final SalesRecordRepository salesRecordRepository;
    private final ProductRepository productRepository;
    private final InventoryRepository inventoryRepository;
    private final UserRepository userRepository;

    public DashboardSummary getSummary() {
        LocalDateTime startOfDay   = LocalDate.now().atStartOfDay();
        LocalDateTime now          = LocalDateTime.now();
        LocalDateTime startOfMonth = LocalDate.now().withDayOfMonth(1).atStartOfDay();

        BigDecimal todaySales   = salesRecordRepository.sumTotalAmountBetween(startOfDay, now);
        BigDecimal monthlySales = salesRecordRepository.sumTotalAmountBetween(startOfMonth, now);
        long totalProducts      = productRepository.findByActiveTrue().size(); // ✅ fixed
        long lowStockCount      = inventoryRepository.findLowStockItems().size();
        long totalUsers         = userRepository.count();

        return new DashboardSummary(todaySales, monthlySales, totalProducts, lowStockCount, totalUsers);
    }

    @Data
    @AllArgsConstructor
    public static class DashboardSummary {
        private BigDecimal todaySales;
        private BigDecimal monthlySales;
        private long totalActiveProducts;
        private long lowStockAlerts;
        private long totalUsers;
    }
}