package com.nexus.ai.dto;

import jakarta.validation.constraints.NotBlank;

public class CodeRequest {
    @NotBlank(message = "Prompt cannot be blank")
    private String prompt;

    public CodeRequest() {}

    public CodeRequest(String prompt) {
        this.prompt = prompt;
    }

    public String getPrompt() {
        return prompt;
    }

    public void setPrompt(String prompt) {
        this.prompt = prompt;
    }
}
