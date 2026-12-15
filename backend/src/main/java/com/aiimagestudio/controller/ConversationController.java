
package com.aiimagestudio.controller;

import com.aiimagestudio.dto.ConversationResponse;
import com.aiimagestudio.service.ConversationService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/conversations")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://ai-powered-social-media-post-genera.vercel.app"
})
public class ConversationController {

    private final ConversationService conversationService;

    public ConversationController(
            ConversationService conversationService) {

        this.conversationService = conversationService;
    }

    // Create a new conversation
    @PostMapping
    public ResponseEntity<ConversationResponse> createConversation(
            @RequestBody Map<String, String> request) {

        if (request == null) {
            throw new org.springframework.web.server.ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Request body is required"
            );
        }

        ConversationResponse conversation =
                conversationService.createConversation(
                        request.get("title")
                );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(conversation);
    }

    // Retrieve all conversations
    @GetMapping
    public ResponseEntity<List<ConversationResponse>> getAllConversations() {

        return ResponseEntity.ok(
                conversationService.getAllConversations()
        );
    }

    // Retrieve conversation by ID
    @GetMapping("/{id}")
    public ResponseEntity<ConversationResponse> getConversationById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                conversationService.getConversationById(id)
        );
    }

    // Rename conversation
    @PutMapping("/{id}")
    public ResponseEntity<ConversationResponse> renameConversation(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        if (request == null) {
            throw new org.springframework.web.server.ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Request body is required"
            );
        }

        ConversationResponse conversation =
                conversationService.renameConversation(
                        id,
                        request.get("title")
                );

        return ResponseEntity.ok(conversation);
    }

    // Delete conversation
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteConversation(
            @PathVariable Long id) {

        conversationService.deleteConversation(id);

        return ResponseEntity.noContent().build();
    }
}
