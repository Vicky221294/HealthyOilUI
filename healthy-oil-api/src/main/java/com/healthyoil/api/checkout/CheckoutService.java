package com.healthyoil.api.checkout;

import com.healthyoil.api.cart.Cart;
import com.healthyoil.api.cart.CartService;
import com.healthyoil.api.cart.CartStatus;
import com.healthyoil.api.orders.Order;
import com.healthyoil.api.orders.OrderItem;
import com.healthyoil.api.orders.OrderRepository;
import com.healthyoil.api.orders.OrderResponse;
import com.healthyoil.api.users.User;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CheckoutService {

  private static final BigDecimal TAX_RATE = new BigDecimal("0.05");
  private static final BigDecimal SHIPPING_FEE = new BigDecimal("50.00");

  private final CartService cartService;
  private final OrderRepository orders;

  public CheckoutService(CartService cartService, OrderRepository orders) {
    this.cartService = cartService;
    this.orders = orders;
  }

  @Transactional
  public OrderResponse checkout(User user, CheckoutRequest request) {
    Cart cart = cartService.activeCart(user);
    if (cart.getItems().isEmpty()) {
      throw new IllegalArgumentException("Cart is empty");
    }

    BigDecimal subtotal = cart.getItems().stream()
        .map(item -> item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
        .reduce(BigDecimal.ZERO, BigDecimal::add);
    BigDecimal tax = subtotal.multiply(TAX_RATE).setScale(2, RoundingMode.HALF_UP);
    BigDecimal total = subtotal.add(tax).add(SHIPPING_FEE);

    Order order = new Order();
    order.setUser(user);
    order.setOrderNumber("HO-" + Instant.now().toEpochMilli());
    order.setSubtotal(subtotal);
    order.setTax(tax);
    order.setShippingFee(SHIPPING_FEE);
    order.setTotal(total);
    order.setShippingName(request.shippingName());
    order.setShippingPhone(request.shippingPhone());
    order.setShippingAddressLine1(request.shippingAddressLine1());
    order.setShippingAddressLine2(request.shippingAddressLine2());
    order.setShippingCity(request.shippingCity());
    order.setShippingState(request.shippingState());
    order.setShippingPostalCode(request.shippingPostalCode());
    order.setShippingCountry(request.shippingCountry());

    cart.getItems().forEach(cartItem -> {
      OrderItem item = new OrderItem();
      item.setOrder(order);
      item.setOil(cartItem.getOil());
      item.setOilNameSnapshot(cartItem.getOil().getName());
      item.setQuantity(cartItem.getQuantity());
      item.setUnitPrice(cartItem.getUnitPrice());
      item.setLineTotal(cartItem.getUnitPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity())));
      order.getItems().add(item);
      cartItem.getOil().setStockQuantity(cartItem.getOil().getStockQuantity() - cartItem.getQuantity());
    });

    cart.setStatus(CartStatus.CHECKED_OUT);
    return OrderResponse.from(orders.save(order));
  }
}

