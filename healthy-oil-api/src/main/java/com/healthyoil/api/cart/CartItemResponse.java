package com.healthyoil.api.cart;

import java.math.BigDecimal;
import java.util.UUID;

public record CartItemResponse(
    UUID id,
    UUID oilId,
    String oilName,
    String oilSlug,
    String imageUrl,
    int quantity,
    BigDecimal unitPrice,
    BigDecimal lineTotal
) {
  static CartItemResponse from(CartItem item) {
    return new CartItemResponse(
        item.getId(),
        item.getOil().getId(),
        item.getOil().getName(),
        item.getOil().getSlug(),
        item.getOil().getImageUrl(),
        item.getQuantity(),
        item.getUnitPrice(),
        item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity()))
    );
  }
}

