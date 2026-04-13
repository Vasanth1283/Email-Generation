package com.emailwriter.app;

public class EmailRequest {

    private String emailContent;
    private String tone;

    // Getters & Setters
    public String getEmailContent() {
        return emailContent;
    }

    public void setEmailContent(String emailContent) {
        this.emailContent = emailContent;
    }

    public String getTone() {
        return tone;
    }

    public void setTone(String tone) {
        this.tone = tone;
    }
}