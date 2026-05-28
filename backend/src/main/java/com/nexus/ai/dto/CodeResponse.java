package com.nexus.ai.dto;

public class CodeResponse {
    private String explanation;
    private String codeSnippet;

    public CodeResponse() {}

    public CodeResponse(String explanation, String codeSnippet) {
        this.explanation = explanation;
        this.codeSnippet = codeSnippet;
    }

    public String getExplanation() {
        return explanation;
    }

    public void setExplanation(String explanation) {
        this.explanation = explanation;
    }

    public String getCodeSnippet() {
        return codeSnippet;
    }

    public void setCodeSnippet(String codeSnippet) {
        this.codeSnippet = codeSnippet;
    }
}
