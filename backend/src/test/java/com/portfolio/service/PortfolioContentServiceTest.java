package com.portfolio.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.config.PortfolioProperties;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PortfolioContentServiceTest {

    private final ObjectMapper objectMapper = new ObjectMapper();

    @TempDir
    Path tempDir;

    @Test
    void loadsValidContent() throws Exception {
        Path file = tempDir.resolve("portfolio.json");
        Files.writeString(file, """
                {
                  "profile": {
                    "name": "Test Name",
                    "role": "Engineer",
                    "pitch": "Pitch",
                    "secondaryPitch": "",
                    "email": "test@example.com",
                    "location": "",
                    "availability": "",
                    "spokenLanguages": []
                  },
                  "highlights": [],
                  "projects": [],
                  "experience": [],
                  "skills": {
                    "languages": [],
                    "backendAndApis": [],
                    "frontend": [],
                    "databases": [],
                    "devopsAndSecurity": [],
                    "aiAndData": [],
                    "cloud": [],
                    "monitoring": []
                  },
                  "education": [],
                  "certifications": [],
                  "links": {"linkedin": "", "github": "", "email": ""}
                }
                """);

        PortfolioContentService service = new PortfolioContentService(
                new PortfolioProperties(file.toString(), "", ""), objectMapper);

        service.loadAndValidate();

        assertEquals("Test Name", service.getPortfolio().profile().name());
        assertEquals("Engineer", service.getPortfolio().profile().role());
    }

    @Test
    void failsWhenFileMissing() {
        PortfolioContentService service = new PortfolioContentService(
                new PortfolioProperties(tempDir.resolve("missing.json").toString(), "", ""), objectMapper);

        IllegalStateException ex = assertThrows(IllegalStateException.class, service::loadAndValidate);
        assertTrue(ex.getMessage().contains("not found"));
    }

    @Test
    void failsWhenRequiredFieldMissing() throws Exception {
        Path file = tempDir.resolve("bad.json");
        Files.writeString(file, """
                {
                  "profile": {"name": "", "role": "Engineer", "email": "t@example.com"},
                  "projects": [],
                  "experience": [],
                  "skills": {"languages":[],"backendAndApis":[],"frontend":[],"databases":[],"devopsAndSecurity":[],"aiAndData":[],"cloud":[],"monitoring":[]},
                  "education": [],
                  "certifications": [],
                  "links": {"linkedin":"", "github":"", "email":""}
                }
                """);

        PortfolioContentService service = new PortfolioContentService(
                new PortfolioProperties(file.toString(), "", ""), objectMapper);

        IllegalStateException ex = assertThrows(IllegalStateException.class, service::loadAndValidate);
        assertTrue(ex.getMessage().contains("profile.name"));
    }
}

