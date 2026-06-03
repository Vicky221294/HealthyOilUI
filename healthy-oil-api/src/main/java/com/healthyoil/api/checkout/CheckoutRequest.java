package com.healthyoil.api.checkout;

import jakarta.validation.constraints.NotBlank;

public record CheckoutRequest(
    @NotBlank String shippingName,
    @NotBlank String shippingPhone,
    @NotBlank String shippingAddressLine1,
    String shippingAddressLine2,
    @NotBlank String shippingCity,
    @NotBlank String shippingState,
    @NotBlank String shippingPostalCode,
    @NotBlank String shippingCountry,
    String paymentMode
) {
}

