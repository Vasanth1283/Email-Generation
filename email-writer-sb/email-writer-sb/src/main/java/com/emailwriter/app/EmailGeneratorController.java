package com.emailwriter.app;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
@CrossOrigin(origins = "*") // allow frontend calls
public class EmailGeneratorController {

    @Autowired
    private EmailGeneratorService emailGeneratorService;

    // POST API to generate email reply
    @PostMapping("/generate")
    public String generateEmail(@RequestBody EmailRequest request) {

        return emailGeneratorService.generateEmailReply(request);
    }
}