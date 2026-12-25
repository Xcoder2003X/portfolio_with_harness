package com.portfolio.model;

import java.util.List;

public record Skills(
        List<String> languages,
        List<String> backendAndApis,
        List<String> frontend,
        List<String> databases,
        List<String> devopsAndSecurity,
        List<String> aiAndData,
        List<String> cloud,
        List<String> monitoring
) {
    public Skills {
        languages = safe(languages);
        backendAndApis = safe(backendAndApis);
        frontend = safe(frontend);
        databases = safe(databases);
        devopsAndSecurity = safe(devopsAndSecurity);
        aiAndData = safe(aiAndData);
        cloud = safe(cloud);
        monitoring = safe(monitoring);
    }

    private static List<String> safe(List<String> value) {
        return value == null ? List.of() : List.copyOf(value);
    }
}
