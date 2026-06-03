package com.healthyoil.api.checkout;

import com.healthyoil.api.orders.OrderResponse;
import com.healthyoil.api.users.User;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/checkout")
public class CheckoutController {

  private final CheckoutService checkoutService;

  public CheckoutController(CheckoutService checkoutService) {
    this.checkoutService = checkoutService;
  }

  @PostMapping
  OrderResponse checkout(@AuthenticationPrincipal User user, @Valid @RequestBody CheckoutRequest request) {
    return checkoutService.checkout(user, request);
  }
}

