package com.healthyoil.api.orders;

import com.healthyoil.api.users.User;
import java.util.List;
import java.util.UUID;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

  private final OrderRepository orders;

  public OrderController(OrderRepository orders) {
    this.orders = orders;
  }

  @GetMapping
  List<OrderResponse> list(@AuthenticationPrincipal User user) {
    return orders.findByUserOrderByCreatedAtDesc(user).stream()
        .map(OrderResponse::from)
        .toList();
  }

  @GetMapping("/{id}")
  OrderResponse detail(@AuthenticationPrincipal User user, @PathVariable UUID id) {
    Order order = orders.findByIdAndUser(id, user)
        .orElseThrow(() -> new IllegalArgumentException("Order was not found"));
    return OrderResponse.from(order);
  }
}

