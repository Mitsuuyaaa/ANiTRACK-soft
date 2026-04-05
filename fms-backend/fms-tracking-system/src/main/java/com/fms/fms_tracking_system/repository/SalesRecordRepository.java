package com.fms.fms_tracking_system.repository;

import com.fms.fms_tracking_system.model.SalesRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public interface SalesRecordRepository extends JpaRepository<SalesRecord, Long> {
    List<SalesRecord> findByProductId(Long productId);
    List<SalesRecord> findByUserId(Long userId);
    List<SalesRecord> findBySaleDateBetween(LocalDateTime from, LocalDateTime to);

    @Query("SELECT COALESCE(SUM(s.totalAmount), 0) FROM SalesRecord s " +
           "WHERE s.saleDate BETWEEN :from AND :to")
    BigDecimal sumTotalAmountBetween(@Param("from") LocalDateTime from,
                                    @Param("to") LocalDateTime to);
}