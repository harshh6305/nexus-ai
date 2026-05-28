package com.nexus.ai.dto;

import jakarta.validation.constraints.NotBlank;

public class ImageRequest {
    @NotBlank(message = "Image description prompt cannot be blank")
    private String prompt;

    public ImageRequest() {}

    public ImageRequest(String prompt) {
        this.prompt = prompt;
    }

    public String getPrompt() {
        return prompt;
    }

    public void setPrompt(String prompt) {
        this.prompt = prompt;
    }
}
