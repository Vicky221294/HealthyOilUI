package com.healthyoil.api.auth;

import com.healthyoil.api.users.User;
import com.healthyoil.api.users.UserRole;
import java.util.UUID;

public record UserResponse(
    UUID id,
    String email,
    String firstName,
    String lastName,
    String phone,
    UserRole role
) {
  public static UserResponse from(User user) {
    return new UserResponse(
        user.getId(),
        user.getEmail(),
        user.getFirstName(),
        user.getLastName(),
        user.getPhone(),
        user.getRole()
    );
  }
}

