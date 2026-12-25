package com.portfolio.model;

import java.util.List;

public record Profile(
        String name,
        String role,
        String pitch,
        String secondaryPitch,
        String email,
        String location,
        String availability,
        List<String> spokenLanguages
) {
    public Profile {
        spokenLanguages = spokenLanguages == null ? List.of() : List.copyOf(spokenLanguages);
    }
}
