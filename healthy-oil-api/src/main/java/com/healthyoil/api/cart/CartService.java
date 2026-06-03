package com.healthyoil.api.cart;

import com.healthyoil.api.oils.Oil;
import com.healthyoil.api.oils.OilRepository;
import com.healthyoil.api.users.User;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CartService {

  private final CartRepository carts;
  private final CartItemRepository cartItems;
  private final OilRepository oils;

  public CartService(CartRepository carts, CartItemRepository cartItems, OilRepository oils) {
    this.carts = carts;
    this.cartItems = cartItems;
    this.oils = oils;
  }

  @Transactional
  public Cart activeCart(User user) {
    return carts.findByUserAndStatus(user, CartStatus.ACTIVE).orElseGet(() -> {
      Cart cart = new Cart();
      cart.setUser(user);
      return carts.save(cart);
    });
  }

  @Transactional
  public CartResponse getCart(User user) {
    return CartResponse.from(activeCart(user));
  }

  @Transactional
  public CartResponse addItem(User user, AddCartItemRequest request) {
    Cart cart = activeCart(user);
    Oil oil = oils.findById(request.oilId())
        .orElseThrow(() -> new IllegalArgumentException("Oil product was not found"));
    validateQuantity(oil, request.quantity());

    CartItem item = cart.getItems().stream()
        .filter(existing -> existing.getOil().getId().equals(oil.getId()))
        .findFirst()
        .orElseGet(() -> {
          CartItem created = new CartItem();
          created.setCart(cart);
          created.setOil(oil);
          created.setUnitPrice(oil.getPrice());
          cart.getItems().add(created);
          return created;
        });

    item.setQuantity(item.getQuantity() == null ? request.quantity() : item.getQuantity() + request.quantity());
    validateQuantity(oil, item.getQuantity());
    return CartResponse.from(carts.save(cart));
  }

  @Transactional
  public CartResponse updateItem(User user, UUID itemId, UpdateCartItemRequest request) {
    Cart cart = activeCart(user);
    CartItem item = cart.getItems().stream()
        .filter(existing -> existing.getId().equals(itemId))
        .findFirst()
        .orElseThrow(() -> new IllegalArgumentException("Cart item was not found"));
    validateQuantity(item.getOil(), request.quantity());
    item.setQuantity(request.quantity());
    return CartResponse.from(carts.save(cart));
  }

  @Transactional
  public CartResponse removeItem(User user, UUID itemId) {
    Cart cart = activeCart(user);
    cart.getItems().removeIf(item -> item.getId().equals(itemId));
    return CartResponse.from(carts.save(cart));
  }

  private void validateQuantity(Oil oil, int quantity) {
    if (!Boolean.TRUE.equals(oil.getActive())) {
      throw new IllegalArgumentException("Oil product is not active");
    }
    if (quantity > oil.getStockQuantity()) {
      throw new IllegalArgumentException("Requested quantity is greater than available stock");
    }
  }
}
