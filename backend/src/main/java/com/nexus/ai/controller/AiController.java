package com.nexus.ai.controller;

import com.nexus.ai.dto.ChatRequest;
import com.nexus.ai.dto.ChatResponse;
import com.nexus.ai.dto.CodeRequest;
import com.nexus.ai.dto.CodeResponse;
import com.nexus.ai.dto.ImageRequest;
import com.nexus.ai.dto.ImageResponse;
import com.nexus.ai.service.AiService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class AiController {

    private static final Logger log = LoggerFactory.getLogger(AiController.class);
    private final AiService aiService;

    public AiController(AiService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(@Valid @RequestBody ChatRequest request) {
        log.info("Received request for /api/chat");
        ChatResponse response = aiService.getChatResponse(request.getMessages());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/code")
    public ResponseEntity<CodeResponse> code(@Valid @RequestBody CodeRequest request) {
        log.info("Received request for /api/code");
        CodeResponse response = aiService.solveCodingProblem(request.getPrompt());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/image")
    public ResponseEntity<ImageResponse> image(@Valid @RequestBody ImageRequest request) {
        log.info("Received request for /api/image");
        ImageResponse response = aiService.generateImage(request.getPrompt());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "message", "NexusAI Service running smoothly"));
    }
}
