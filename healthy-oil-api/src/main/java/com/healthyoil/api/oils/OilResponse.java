package com.healthyoil.api.oils;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public record OilResponse(
    UUID id,
    String name,
    String slug,
    String description,
    String imageUrl,
    BigDecimal price,
    String currency,
    Integer stockQuantity,
    List<OilHealthInfoResponse> healthInfos
) {
  static OilResponse from(Oil oil) {
    return new OilResponse(
        oil.getId(),
        oil.getName(),
        oil.getSlug(),
        oil.getDescription(),
        oil.getImageUrl(),
        oil.getPrice(),
        oil.getCurrency(),
        oil.getStockQuantity(),
        oil.getHealthInfos().stream().map(OilHealthInfoResponse::from).toList()
    );
  }
}

