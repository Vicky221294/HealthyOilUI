package com.healthyoil.api.cart;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public record CartResponse(
    UUID id,
    CartStatus status,
    List<CartItemResponse> items,
    BigDecimal subtotal
) {
  static CartResponse from(Cart cart) {
    List<CartItemResponse> items = cart.getItems().stream().map(CartItemResponse::from).toList();
    BigDecimal subtotal = items.stream()
        .map(CartItemResponse::lineTotal)
        .reduce(BigDecimal.ZERO, BigDecimal::add);
    return new CartResponse(cart.getId(), cart.getStatus(), items, subtotal);
  }
}

