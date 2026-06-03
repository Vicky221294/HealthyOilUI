package com.healthyoil.api.cart;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public record AddCartItemRequest(
    @NotNull UUID oilId,
    @Min(1) int quantity
) {
}

