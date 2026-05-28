package com.nexus.ai.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public class ChatRequest {
    @NotEmpty(message = "Conversation messages history cannot be empty")
    private List<ChatMessageDto> messages;

    public ChatRequest() {}

    public ChatRequest(List<ChatMessageDto> messages) {
        this.messages = messages;
    }

    public List<ChatMessageDto> getMessages() {
        return messages;
    }

    public void setMessages(List<ChatMessageDto> messages) {
        this.messages = messages;
    }
}
