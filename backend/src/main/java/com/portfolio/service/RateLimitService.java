package com.portfolio.service;

import com.portfolio.config.ContactProperties;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimitService {

    private final ContactProperties properties;
    private final Map<String, Window> windows = new ConcurrentHashMap<>();

    public RateLimitService(ContactProperties properties) {
        this.properties = properties;
    }

    public boolean allow(String key) {
        Instant now = Instant.now();
        Window window = windows.compute(key, (k, existing) -> {
            if (existing == null || existing.expiresAt().isBefore(now)) {
                return new Window(1, now.plusSeconds(properties.windowSeconds()));
            }
            return new Window(existing.count() + 1, existing.expiresAt());
        });
        return window.count() <= properties.maxRequests();
    }

    public void reset() {
        windows.clear();
    }

    private record Window(int count, Instant expiresAt) {
    }
}
