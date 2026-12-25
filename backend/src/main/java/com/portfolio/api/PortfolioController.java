package com.portfolio.api;

import com.portfolio.model.Portfolio;
import com.portfolio.service.PortfolioContentService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class PortfolioController {

    private final PortfolioContentService contentService;

    public PortfolioController(PortfolioContentService contentService) {
        this.contentService = contentService;
    }

    @GetMapping("/portfolio")
    public Portfolio getPortfolio() {
        return contentService.getPortfolio();
    }
}
