package com.healthyoil.api.cart;

import com.healthyoil.api.users.User;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/cart")
public class CartController {

  private final CartService cartService;

  public CartController(CartService cartService) {
    this.cartService = cartService;
  }

  @GetMapping
  CartResponse getCart(@AuthenticationPrincipal User user) {
    return cartService.getCart(user);
  }

  @PostMapping("/items")
  CartResponse addItem(@AuthenticationPrincipal User user, @Valid @RequestBody AddCartItemRequest request) {
    return cartService.addItem(user, request);
  }

  @PatchMapping("/items/{itemId}")
  CartResponse updateItem(
      @AuthenticationPrincipal User user,
      @PathVariable UUID itemId,
      @Valid @RequestBody UpdateCartItemRequest request
  ) {
    return cartService.updateItem(user, itemId, request);
  }

  @DeleteMapping("/items/{itemId}")
  CartResponse removeItem(@AuthenticationPrincipal User user, @PathVariable UUID itemId) {
    return cartService.removeItem(user, itemId);
  }
}

