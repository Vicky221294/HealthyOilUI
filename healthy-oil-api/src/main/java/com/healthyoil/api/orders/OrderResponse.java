package com.healthyoil.api.orders;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record OrderResponse(
    UUID id,
    String orderNumber,
    OrderStatus status,
    BigDecimal subtotal,
    BigDecimal tax,
    BigDecimal shippingFee,
    BigDecimal total,
    String shippingName,
    String shippingPhone,
    String shippingAddressLine1,
    String shippingAddressLine2,
    String shippingCity,
    String shippingState,
    String shippingPostalCode,
    String shippingCountry,
    Instant createdAt,
    List<OrderItemResponse> items
) {
  public static OrderResponse from(Order order) {
    return new OrderResponse(
        order.getId(),
        order.getOrderNumber(),
        order.getStatus(),
        order.getSubtotal(),
        order.getTax(),
        order.getShippingFee(),
        order.getTotal(),
        order.getShippingName(),
        order.getShippingPhone(),
        order.getShippingAddressLine1(),
        order.getShippingAddressLine2(),
        order.getShippingCity(),
        order.getShippingState(),
        order.getShippingPostalCode(),
        order.getShippingCountry(),
        order.getCreatedAt(),
        order.getItems().stream().map(OrderItemResponse::from).toList()
    );
  }
}

