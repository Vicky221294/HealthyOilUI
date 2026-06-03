package com.healthyoil.api.auth;

public record AuthResponse(
    UserResponse user,
    String accessToken
) {
}

