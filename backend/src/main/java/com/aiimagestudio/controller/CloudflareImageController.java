
package com.aiimagestudio.controller;

import com.aiimagestudio.service.CloudflareImageService;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cloudflare")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://ai-powered-social-media-post-genera.vercel.app"
})
public class CloudflareImageController {

    private final CloudflareImageService cloudflareImageService;

    public CloudflareImageController(
            CloudflareImageService cloudflareImageService) {

        this.cloudflareImageService = cloudflareImageService;
    }

    // Existing text-to-image endpoint
    @PostMapping(
            value = "/generate",
            produces = MediaType.IMAGE_PNG_VALUE
    )
    public ResponseEntity<byte[]> generateImage(
            @RequestParam String prompt) {

        byte[] image = cloudflareImageService.generateImage(prompt);

        return buildImageResponse(image);
    }

    // Existing reference-image endpoint
    @PostMapping(
            value = "/generate-with-reference",
            produces = MediaType.IMAGE_PNG_VALUE
    )
    public ResponseEntity<byte[]> generateWithReference(
            @RequestParam String prompt,
            @RequestParam Long referenceImageId) {

        byte[] image = cloudflareImageService.generateImage(
                prompt, referenceImageId
        );

        return buildImageResponse(image);
    }

    // Option 1: Custom design prompt + post content
    @PostMapping(
            value = "/generate-post",
            produces = MediaType.IMAGE_PNG_VALUE
    )
    public ResponseEntity<byte[]> generatePost(
            @RequestParam String contentPrompt,
            @RequestParam String designPrompt,
            @RequestParam String platform,
            @RequestParam(required = false) Long conversationId) {

        byte[] image =
                cloudflareImageService.generatePostWithCustomDesign(
                        contentPrompt,
                        designPrompt,
                        platform,
                        conversationId
                );

        return buildImageResponse(image);
    }

    // Option 2: Reference image + post content
    @PostMapping(
            value = "/generate-post-with-reference",
            produces = MediaType.IMAGE_PNG_VALUE
    )
    public ResponseEntity<byte[]> generatePostWithReference(
            @RequestParam String contentPrompt,
            @RequestParam String platform,
            @RequestParam Long referenceImageId,
            @RequestParam(required = false) Long conversationId) {

        byte[] image =
                cloudflareImageService.generatePostWithReference(
                        contentPrompt,
                        platform,
                        referenceImageId,
                        conversationId
                );

        return buildImageResponse(image);
    }

    // Common response method
    private ResponseEntity<byte[]> buildImageResponse(byte[] image) {

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=generated-image.png"
                )
                .contentType(MediaType.IMAGE_PNG)
                .body(image);
    }

    @PostMapping(
            value = "/generate-post-simple",
            produces = MediaType.IMAGE_PNG_VALUE
    )
    public ResponseEntity<byte[]> generatePostSimple(
            @RequestParam String contentPrompt,
            @RequestParam String designPrompt,
            @RequestParam String platform) {

        byte[] image = cloudflareImageService.generatePostWithCustomDesign(
                contentPrompt,
                designPrompt,
                platform
        );

        return buildImageResponse(image);
    }
    @PostMapping(
            value = "/generate-post-reference-simple",
            produces = MediaType.IMAGE_PNG_VALUE
    )
    public ResponseEntity<byte[]> generatePostReferenceSimple(
            @RequestParam String contentPrompt,
            @RequestParam String platform,
            @RequestParam Long referenceImageId) {

        byte[] image = cloudflareImageService.generatePostWithReference(
                contentPrompt,
                platform,
                referenceImageId
        );

        return buildImageResponse(image);
    }
}
