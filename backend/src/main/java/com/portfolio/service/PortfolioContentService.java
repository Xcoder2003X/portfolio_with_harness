package com.portfolio.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.config.PortfolioProperties;
import com.portfolio.model.Portfolio;
import com.portfolio.model.ShortItem;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class PortfolioContentService {

    private static final Logger log = LoggerFactory.getLogger(PortfolioContentService.class);
    private static final Pattern TIKTOK_VIDEO_ID = Pattern.compile("/video/(\\d+)");

    private final PortfolioProperties properties;
    private final ObjectMapper objectMapper;
    private Portfolio portfolio;

    public PortfolioContentService(PortfolioProperties properties, ObjectMapper objectMapper) {
        this.properties = properties;
        this.objectMapper = objectMapper;
    }

    @PostConstruct
    void loadAndValidate() {
        Path path = Path.of(properties.contentPath()).toAbsolutePath().normalize();
        if (!Files.exists(path)) {
            throw new IllegalStateException("Portfolio content file not found: " + path);
        }
        if (!Files.isRegularFile(path)) {
            throw new IllegalStateException("Portfolio content path is not a file: " + path);
        }

        final Portfolio loaded;
        try (InputStream input = Files.newInputStream(path)) {
            loaded = objectMapper.readValue(input, Portfolio.class);
        } catch (IOException e) {
            throw new IllegalStateException("Failed to read portfolio content: " + path, e);
        }

        validate(loaded, path);
        this.portfolio = normalize(loaded);
    }

    public Portfolio getPortfolio() {
        return portfolio;
    }

    private void validate(Portfolio p, Path path) {
        if (p == null) {
            throw new IllegalStateException("Portfolio content is empty: " + path);
        }
        if (p.profile() == null) {
            throw new IllegalStateException("Portfolio profile is required: " + path);
        }
        requireText(p.profile().name(), "profile.name", path);
        requireText(p.profile().role(), "profile.role", path);
        requireText(p.profile().email(), "profile.email", path);
        if (p.skills() == null) {
            throw new IllegalStateException("Portfolio skills are required: " + path);
        }
        if (p.links() == null) {
            throw new IllegalStateException("Portfolio links are required: " + path);
        }
        if (p.projects() == null || p.experience() == null || p.education() == null || p.certifications() == null || p.shorts() == null) {
            throw new IllegalStateException("Portfolio lists must not be null: " + path);
        }
    }

    private Portfolio normalize(Portfolio p) {
        List<ShortItem> validShorts = new ArrayList<>();
        for (ShortItem item : p.shorts()) {
            if (item == null) {
                log.warn("Skipping invalid short: null entry");
                continue;
            }
            if (isBlank(item.title()) || isBlank(item.url()) || isBlank(item.cover())) {
                log.warn("Skipping invalid short: missing title/url/cover");
                continue;
            }
            if (extractTikTokVideoId(item.url()) == null) {
                log.warn("Skipping invalid short link (no TikTok video id): {}", item.url());
                continue;
            }
            validShorts.add(item);
        }
        return new Portfolio(
                p.profile(),
                p.highlights(),
                p.projects(),
                p.experience(),
                p.skills(),
                p.education(),
                p.certifications(),
                p.links(),
                validShorts
        );
    }

    public static String extractTikTokVideoId(String url) {
        if (url == null) {
            return null;
        }
        Matcher matcher = TIKTOK_VIDEO_ID.matcher(url);
        if (matcher.find()) {
            return matcher.group(1);
        }
        return null;
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private void requireText(String value, String field, Path path) {
        if (value == null || value.isBlank()) {
            throw new IllegalStateException("Missing required field '" + field + "' in " + path);
        }
    }
}
