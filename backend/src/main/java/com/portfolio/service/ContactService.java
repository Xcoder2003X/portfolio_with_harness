package com.portfolio.service;

import com.portfolio.api.ContactRequest;
import com.portfolio.api.RateLimitExceededException;
import com.portfolio.config.ContactProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    private static final Logger log = LoggerFactory.getLogger(ContactService.class);

    private final ContactProperties properties;
    private final RateLimitService rateLimitService;
    private final JavaMailSender mailSender;

    public ContactService(ContactProperties properties,
                          RateLimitService rateLimitService,
                          ObjectProvider<JavaMailSender> mailSender) {
        this.properties = properties;
        this.rateLimitService = rateLimitService;
        this.mailSender = mailSender.getIfAvailable();
    }

    public void handle(ContactRequest request, String clientKey) {
        if (request.website() != null && !request.website().isBlank()) {
            log.info("Contact form honeypot triggered; ignoring submission");
            return;
        }

        if (!rateLimitService.allow(clientKey)) {
            throw new RateLimitExceededException();
        }

        send(request);
    }

    private void send(ContactRequest request) {
        String to = properties.to();
        if (to == null || to.isBlank()) {
            throw new IllegalStateException("Contact recipient is not configured (CONTACT_TO)");
        }
        if (mailSender == null) {
            throw new IllegalStateException("Mail sender is not configured (SMTP settings)");
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setReplyTo(request.email());
        message.setSubject(properties.subjectPrefix() + " " + request.name());
        message.setText("Name: " + request.name() + "\n"
                + "Email: " + request.email() + "\n\n"
                + request.message());
        mailSender.send(message);
    }
}
