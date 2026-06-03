package com.healthyoil.api.oils;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OilRepository extends JpaRepository<Oil, UUID> {
  @EntityGraph(attributePaths = "healthInfos")
  List<Oil> findByActiveTrueOrderByNameAsc();

  @EntityGraph(attributePaths = "healthInfos")
  Optional<Oil> findBySlugAndActiveTrue(String slug);
}

