package com.portfolio.model;

import java.util.List;

public record Portfolio(
        Profile profile,
        List<String> highlights,
        List<Project> projects,
        List<Experience> experience,
        Skills skills,
        List<Education> education,
        List<String> certifications,
        Links links,
        List<ShortItem> shorts
) {
    public Portfolio {
        highlights = highlights == null ? List.of() : List.copyOf(highlights);
        projects = projects == null ? List.of() : List.copyOf(projects);
        experience = experience == null ? List.of() : List.copyOf(experience);
        education = education == null ? List.of() : List.copyOf(education);
        certifications = certifications == null ? List.of() : List.copyOf(certifications);
        shorts = shorts == null ? List.of() : List.copyOf(shorts);
    }
}
