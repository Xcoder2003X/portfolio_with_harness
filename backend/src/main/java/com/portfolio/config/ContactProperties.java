package com.portfolio.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "portfolio.contact")
public record ContactProperties(
        String to,
        String subjectPrefix,
        int maxRequests,
        int windowSeconds
) {
    public ContactProperties {
        if (subjectPrefix == null || subjectPrefix.isBlank()) {
            subjectPrefix = "[Portfolio Contact]";
        }
        if (maxRequests <= 0) {
            maxRequests = 5;
        }
        if (windowSeconds <= 0) {
            windowSeconds = 600;
        }
    }
}
