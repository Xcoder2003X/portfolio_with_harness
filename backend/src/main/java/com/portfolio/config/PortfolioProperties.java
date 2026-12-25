package com.portfolio.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "portfolio")
public record PortfolioProperties(
        String contentPath,
        String frontendOrigin,
        String cvPath
) {
    public PortfolioProperties {
        if (contentPath == null || contentPath.isBlank()) {
            contentPath = "../content/portfolio.json";
        }
        if (frontendOrigin == null) {
            frontendOrigin = "";
        }
        if (cvPath == null || cvPath.isBlank()) {
            cvPath = "../content/cv.pdf";
        }
    }
}
