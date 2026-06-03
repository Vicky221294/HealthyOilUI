package com.healthyoil.api.cart;

import com.healthyoil.api.users.User;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartRepository extends JpaRepository<Cart, UUID> {
  @EntityGraph(attributePaths = {"items", "items.oil"})
  Optional<Cart> findByUserAndStatus(User user, CartStatus status);
}

