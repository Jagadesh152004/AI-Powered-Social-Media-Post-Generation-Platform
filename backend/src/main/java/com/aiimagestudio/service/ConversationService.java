
package com.aiimagestudio.service;

import com.aiimagestudio.dto.ConversationResponse;
import com.aiimagestudio.dto.GeneratedImageSummary;
import com.aiimagestudio.entity.Conversation;
import com.aiimagestudio.entity.GeneratedImage;
import com.aiimagestudio.repository.ConversationRepository;
import com.aiimagestudio.repository.GeneratedImageRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ConversationService {

    private final ConversationRepository conversationRepository;
    private final GeneratedImageRepository generatedImageRepository;

    public ConversationService(
            ConversationRepository conversationRepository,
            GeneratedImageRepository generatedImageRepository) {

        this.conversationRepository = conversationRepository;
        this.generatedImageRepository = generatedImageRepository;
    }

    // Create a new conversation
    @Transactional
    public ConversationResponse createConversation(String title) {

        if (title == null || title.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Conversation title cannot be empty"
            );
        }

        Conversation conversation = new Conversation();
        conversation.setTitle(title.trim());

        Conversation savedConversation =
                conversationRepository.save(conversation);

        return convertToResponse(savedConversation);
    }

    // Retrieve all conversations
    @Transactional(readOnly = true)
    public List<ConversationResponse> getAllConversations() {

        return conversationRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Retrieve one conversation with its generated images
    @Transactional(readOnly = true)
    public ConversationResponse getConversationById(Long id) {

        Conversation conversation = findConversation(id);

        List<GeneratedImage> generatedImages =
                generatedImageRepository.findByConversationId(id);

        return convertToResponse(conversation, generatedImages);
    }

    // Rename an existing conversation
    @Transactional
    public ConversationResponse renameConversation(
            Long id,
            String newTitle) {

        if (newTitle == null || newTitle.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Conversation title cannot be empty"
            );
        }

        Conversation conversation = findConversation(id);

        conversation.setTitle(newTitle.trim());
        conversation.setUpdatedAt(LocalDateTime.now());

        Conversation updatedConversation =
                conversationRepository.save(conversation);

        return convertToResponse(updatedConversation);
    }

    // Delete conversation while preserving generated images
    @Transactional
    public void deleteConversation(Long id) {

        Conversation conversation = findConversation(id);

        List<GeneratedImage> generatedImages =
                generatedImageRepository.findByConversationId(id);

        for (GeneratedImage image : generatedImages) {
            image.setConversation(null);
        }

        generatedImageRepository.saveAll(generatedImages);

        conversationRepository.delete(conversation);
    }

    // Find conversation or throw 404
    private Conversation findConversation(Long id) {

        return conversationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Conversation not found: " + id
                ));
    }

    // Convert conversation and generated images into response DTO
    private ConversationResponse convertToResponse(
            Conversation conversation) {

        List<GeneratedImage> generatedImages =
                generatedImageRepository.findByConversationId(
                        conversation.getId()
                );

        return convertToResponse(conversation, generatedImages);
    }

    private ConversationResponse convertToResponse(
            Conversation conversation,
            List<GeneratedImage> generatedImages) {

        List<GeneratedImageSummary> imageSummaries =
                generatedImages.stream()
                        .map(image -> new GeneratedImageSummary(
                                image.getId(),
                                image.getContentPrompt(),
                                image.getPlatform(),
                                image.getContentType(),
                                image.getPostDescription(),
                                image.getHashtags(),
                                image.getCreatedAt()
                        ))
                        .toList();

        return new ConversationResponse(
                conversation.getId(),
                conversation.getTitle(),
                conversation.getCreatedAt(),
                conversation.getUpdatedAt(),
                imageSummaries
        );
    }
}
