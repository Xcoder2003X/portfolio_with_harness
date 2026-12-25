package com.portfolio.model;

import java.util.List;

public record Project(
        String title,
        String year,
        String problem,
        String whatIDid,
        List<String> stack,
        ProjectLinks links
) {
    public Project {
        stack = stack == null ? List.of() : List.copyOf(stack);
    }
}
