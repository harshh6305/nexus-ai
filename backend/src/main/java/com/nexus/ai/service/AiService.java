package com.nexus.ai.service;

import com.nexus.ai.dto.ChatMessageDto;
import com.nexus.ai.dto.ChatResponse;
import com.nexus.ai.dto.CodeResponse;
import com.nexus.ai.dto.ImageResponse;

import java.util.List;

public interface AiService {
    /**
     * Resolves conversation dialogue incorporating previous context and fetches the next AI message response.
     */
    ChatResponse getChatResponse(List<ChatMessageDto> messages);

    /**
     * Specialized prompt wrapper to extract structured explanations and code snippets.
     */
    CodeResponse solveCodingProblem(String prompt);

    /**
     * Call image generation endpoints or return fallback demo generation links.
     */
    ImageResponse generateImage(String prompt);
}
