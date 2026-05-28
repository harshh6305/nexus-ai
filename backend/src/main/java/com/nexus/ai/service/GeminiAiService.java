package com.nexus.ai.service;

import com.nexus.ai.dto.ChatMessageDto;
import com.nexus.ai.dto.ChatResponse;
import com.nexus.ai.dto.CodeResponse;
import com.nexus.ai.dto.ImageResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class GeminiAiService implements AiService {

    private static final Logger log = LoggerFactory.getLogger(GeminiAiService.class);
    private final WebClient webClient;

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.model:gemini-2.0-flash}")
    private String model;

    @Value("${gemini.api.url:https://generativelanguage.googleapis.com/v1beta}")
    private String apiUrl;

    public GeminiAiService(WebClient webClient) {
        this.webClient = webClient;
    }

    @Override
    public ChatResponse getChatResponse(List<ChatMessageDto> messages) {
        log.debug("Sending chat conversation history to Gemini (size: {})", messages.size());

        // Map frontend messages into Gemini API contents structure
        List<GeminiContent> contents = messages.stream()
                .map(msg -> {
                    String role = "assistant".equalsIgnoreCase(msg.getRole()) || "model".equalsIgnoreCase(msg.getRole()) 
                            ? "model" 
                            : "user";
                    return new GeminiContent(role, Collections.singletonList(new GeminiPart(msg.getContent())));
                })
                .collect(Collectors.toList());

        GeminiRequest request = new GeminiRequest(contents);
        String url = String.format("%s/models/%s:generateContent?key=%s", apiUrl, model, apiKey);

        try {
            GeminiResponse response = webClient.post()
                    .uri(url)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(request)
                    .retrieve()
                    .bodyToMono(GeminiResponse.class)
                    .block();

            if (response != null && response.getCandidates() != null && !response.getCandidates().isEmpty()) {
                String aiText = response.getCandidates().get(0).getContent().getParts().get(0).getText();
                
                // Visual dynamic mockup mapping
                String imageUrl = null;
                String lowerText = messages.get(messages.size() - 1).getContent().toLowerCase();
                if (lowerText.contains("generate image") || lowerText.contains("draw") || lowerText.contains("create an image") || lowerText.contains("picture of")) {
                    imageUrl = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1024&auto=format&fit=crop";
                }

                return new ChatResponse("assistant", aiText, imageUrl);
            }
        } catch (Exception e) {
            log.error("Error communicating with Gemini API", e);
            throw new RuntimeException("Failed to fetch response from Gemini: " + e.getMessage(), e);
        }

        return new ChatResponse("assistant", "I apologize, but I could not generate a response at this moment.", null);
    }

    @Override
    public CodeResponse solveCodingProblem(String prompt) {
        log.debug("Sending coding prompt to Gemini: {}", prompt);
        
        String systemInstructions = "You are an expert software engineer. Solve the following programming problem. " +
                "Format your response by breaking it down into: " +
                "1. Brief conceptual explanation. " +
                "2. A clean, optimized, commented code block. " +
                "Include the language marker in the code block. Keep your explanation concise and clear.";
        
        List<GeminiContent> contents = new ArrayList<>();
        contents.add(new GeminiContent("user", Collections.singletonList(new GeminiPart(systemInstructions + "\n\nProblem:\n" + prompt))));

        GeminiRequest request = new GeminiRequest(contents);
        String url = String.format("%s/models/%s:generateContent?key=%s", apiUrl, model, apiKey);

        try {
            GeminiResponse response = webClient.post()
                    .uri(url)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(request)
                    .retrieve()
                    .bodyToMono(GeminiResponse.class)
                    .block();

            if (response != null && response.getCandidates() != null && !response.getCandidates().isEmpty()) {
                String fullAnswer = response.getCandidates().get(0).getContent().getParts().get(0).getText();
                
                String codeSnippet = "";
                String explanation = fullAnswer;

                int codeBlockStart = fullAnswer.indexOf("```");
                if (codeBlockStart != -1) {
                    explanation = fullAnswer.substring(0, codeBlockStart).trim();
                    codeSnippet = fullAnswer.substring(codeBlockStart).trim();
                }

                return new CodeResponse(explanation, codeSnippet);
            }
        } catch (Exception e) {
            log.error("Error communicating with Gemini API for code solution", e);
            throw new RuntimeException("Failed to generate code solution: " + e.getMessage(), e);
        }

        return new CodeResponse("Could not generate solution.", "");
    }

    @Override
    public ImageResponse generateImage(String prompt) {
        log.debug("Generating image mock for prompt: {}", prompt);
        String query = prompt.trim().replaceAll("[^a-zA-Z0-9\\s]", "").replaceAll("\\s+", ",");
        String finalImageUrl = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1024&auto=format&fit=crop";
        
        if (!query.isEmpty()) {
            finalImageUrl = "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1024&auto=format&fit=crop&sig=" + System.currentTimeMillis();
        }
        
        return new ImageResponse(finalImageUrl);
    }

    // ─── Gemini API Mapping Helpers (Boilerplate-free standard classes) ───

    public static class GeminiRequest {
        private List<GeminiContent> contents;

        public GeminiRequest() {}

        public GeminiRequest(List<GeminiContent> contents) {
            this.contents = contents;
        }

        public List<GeminiContent> getContents() {
            return contents;
        }

        public void setContents(List<GeminiContent> contents) {
            this.contents = contents;
        }
    }

    public static class GeminiContent {
        private String role;
        private List<GeminiPart> parts;

        public GeminiContent() {}

        public GeminiContent(String role, List<GeminiPart> parts) {
            this.role = role;
            this.parts = parts;
        }

        public String getRole() {
            return role;
        }

        public void setRole(String role) {
            this.role = role;
        }

        public List<GeminiPart> getParts() {
            return parts;
        }

        public void setParts(List<GeminiPart> parts) {
            this.parts = parts;
        }
    }

    public static class GeminiPart {
        private String text;

        public GeminiPart() {}

        public GeminiPart(String text) {
            this.text = text;
        }

        public String getText() {
            return text;
        }

        public void setText(String text) {
            this.text = text;
        }
    }

    public static class GeminiResponse {
        private List<GeminiCandidate> candidates;

        public GeminiResponse() {}

        public GeminiResponse(List<GeminiCandidate> candidates) {
            this.candidates = candidates;
        }

        public List<GeminiCandidate> getCandidates() {
            return candidates;
        }

        public void setCandidates(List<GeminiCandidate> candidates) {
            this.candidates = candidates;
        }
    }

    public static class GeminiCandidate {
        private GeminiContent content;

        public GeminiCandidate() {}

        public GeminiCandidate(GeminiContent content) {
            this.content = content;
        }

        public GeminiContent getContent() {
            return content;
        }

        public void setContent(GeminiContent content) {
            this.content = content;
        }
    }
}
