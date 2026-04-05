package com.fms.fms_tracking_system.dto;

import jakarta.validation.constraints.*;
import lombok.Data;
import com.fms.fms_tracking_system.model.Role;

@Data
public class RegisterRequest {
    @NotBlank
    @Size(min = 3, max = 50)
    private String username;

    @NotBlank
    @Email
    private String email;

    @NotBlank
    @Size(min = 8, message = "Password must be at least 8 characters")
    private String password;

    @NotNull
    private Role role;  // <-- add this
}