package com.portfolio;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class PortfolioApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void contextLoads() {
    }

    @Test
    void getPortfolioReturnsContent() throws Exception {
        mockMvc.perform(get("/api/portfolio"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.profile.name").value("Ayoub Ait Chikh"))
                .andExpect(jsonPath("$.profile.email").value("ayoub.aitchikh23@ump.ac.ma"))
                .andExpect(jsonPath("$.projects").isArray())
                .andExpect(jsonPath("$.projects[0].title").value("Webhook Shield"))
                .andExpect(jsonPath("$.experience").isArray())
                .andExpect(jsonPath("$.skills.languages").isArray())
                .andExpect(jsonPath("$.links.github").value("https://github.com/Xcoder2003X"));
    }
}
