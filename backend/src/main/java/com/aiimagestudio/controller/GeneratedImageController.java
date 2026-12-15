
package com.aiimagestudio.controller;

import com.aiimagestudio.dto.GeneratedImageResponse;
import com.aiimagestudio.entity.GeneratedImage;
import com.aiimagestudio.service.GeneratedImageService;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/generated-images")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://ai-powered-social-media-post-genera.vercel.app"

})

public class GeneratedImageController {

    private final GeneratedImageService generatedImageService;

    public GeneratedImageController(
            GeneratedImageService generatedImageService) {

        this.generatedImageService = generatedImageService;
    }

    // Retrieve all generated image details
    @GetMapping
    public ResponseEntity<List<GeneratedImageResponse>> getAllImages() {

        List<GeneratedImageResponse> images =
                generatedImageService.getAllGeneratedImages();

        return ResponseEntity.ok(images);
    }

    // Retrieve one generated image for displaying in React
    @GetMapping(
            value = "/{id}/image",
            produces = MediaType.IMAGE_PNG_VALUE
    )
    public ResponseEntity<byte[]> getImageById(
            @PathVariable Long id) {

        GeneratedImage image =
                generatedImageService.getGeneratedImageById(id);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=generated-image-" + id + ".png"
                )
                .contentType(
                        MediaType.parseMediaType(image.getContentType())
                )
                .body(image.getImageData());
    }

    // Download generated image
    @GetMapping("/{id}/download")
    public ResponseEntity<byte[]> downloadImage(
            @PathVariable Long id) {

        GeneratedImage image =
                generatedImageService.getGeneratedImageById(id);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=generated-image-" + id + ".png"
                )
                .contentType(
                        MediaType.parseMediaType(image.getContentType())
                )
                .contentLength(image.getImageData().length)
                .body(image.getImageData());
    }
}
