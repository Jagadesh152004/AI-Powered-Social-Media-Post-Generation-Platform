
package com.aiimagestudio.service;

import com.aiimagestudio.dto.GeneratedImageResponse;
import com.aiimagestudio.entity.GeneratedImage;
import com.aiimagestudio.repository.GeneratedImageRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class GeneratedImageService {

    private final GeneratedImageRepository generatedImageRepository;

    public GeneratedImageService(
            GeneratedImageRepository generatedImageRepository) {

        this.generatedImageRepository = generatedImageRepository;
    }

    // Retrieve all generated images without image bytes
    public List<GeneratedImageResponse> getAllGeneratedImages() {

        List<GeneratedImage> images =
                generatedImageRepository.findAll();

        return images.stream()
                .map(image -> new GeneratedImageResponse(
                        image.getId(),
                        image.getContentPrompt(),
                        image.getDesignPrompt(),
                        image.getPlatform(),
                        image.getModel(),
                        image.getReferenceImageId(),
                        image.getContentType(),
                        image.getCreatedAt(),
                        image.getPostDescription(),
                        image.getHashtags()
                ))
                .toList();
    }

    // Retrieve one generated image by ID
    public GeneratedImage getGeneratedImageById(Long id) {

        return generatedImageRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Generated image not found: " + id
                ));
    }
}
