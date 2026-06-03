package com.healthyoil.api.orders;

import com.healthyoil.api.users.User;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, UUID> {
  @EntityGraph(attributePaths = {"items", "items.oil"})
  List<Order> findByUserOrderByCreatedAtDesc(User user);

  @EntityGraph(attributePaths = {"items", "items.oil"})
  Optional<Order> findByIdAndUser(UUID id, User user);
}

