package com.healthyoil.api.cart;

import jakarta.validation.constraints.Min;

public record UpdateCartItemRequest(
    @Min(1) int quantity
) {
}

