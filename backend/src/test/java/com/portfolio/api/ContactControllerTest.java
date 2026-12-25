package com.portfolio.api;

import com.portfolio.service.RateLimitService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = {
        "portfolio.contact.to=test@example.com",
        "portfolio.contact.max-requests=2",
        "portfolio.contact.window-seconds=600"
})
@AutoConfigureMockMvc
class ContactControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private RateLimitService rateLimitService;

    @MockBean
    private JavaMailSender mailSender;

    @BeforeEach
    void setUp() {
        rateLimitService.reset();
    }

    @Test
    void validContactReturns202() throws Exception {
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Jane Recruiter",
                                  "email": "jane@example.com",
                                  "message": "Hello, I would like to connect.",
                                  "website": ""
                                }
                                """))
                .andExpect(status().isAccepted());

        verify(mailSender, times(1)).send(any(SimpleMailMessage.class));
    }

    @Test
    void invalidContactReturns400() throws Exception {
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "",
                                  "email": "not-an-email",
                                  "message": ""
                                }
                                """))
                .andExpect(status().isBadRequest());

        verify(mailSender, never()).send(any(SimpleMailMessage.class));
    }

    @Test
    void honeypotReturns202ButDoesNotSend() throws Exception {
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "name": "Bot",
                                  "email": "bot@example.com",
                                  "message": "spam",
                                  "website": "http://spam.example"
                                }
                                """))
                .andExpect(status().isAccepted());

        verify(mailSender, never()).send(any(SimpleMailMessage.class));
    }

    @Test
    void tooManyRequestsReturns429() throws Exception {
        String body = """
                {
                  "name": "Jane Recruiter",
                  "email": "jane@example.com",
                  "message": "Hello"
                }
                """;

        mockMvc.perform(post("/api/contact").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isAccepted());
        mockMvc.perform(post("/api/contact").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isAccepted());
        mockMvc.perform(post("/api/contact").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isTooManyRequests());

        verify(mailSender, times(2)).send(any(SimpleMailMessage.class));
    }
}
