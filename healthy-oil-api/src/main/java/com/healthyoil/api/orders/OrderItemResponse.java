package com.healthyoil.api.orders;

import java.math.BigDecimal;
import java.util.UUID;

public record OrderItemResponse(
    UUID id,
    String oilName,
    int quantity,
    BigDecimal unitPrice,
    BigDecimal lineTotal
) {
  static OrderItemResponse from(OrderItem item) {
    return new OrderItemResponse(
        item.getId(),
        item.getOilNameSnapshot(),
        item.getQuantity(),
        item.getUnitPrice(),
        item.getLineTotal()
    );
  }
}

