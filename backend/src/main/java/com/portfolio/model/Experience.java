package com.portfolio.model;

import java.util.List;

public record Experience(
        String company,
        String role,
        String dates,
        List<String> achievements
) {
    public Experience {
        achievements = achievements == null ? List.of() : List.copyOf(achievements);
    }
}
