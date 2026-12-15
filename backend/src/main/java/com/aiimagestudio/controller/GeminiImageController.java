/*

package com.aiimagestudio.controller;

import com.aiimagestudio.service.GeminiImageService;
import org.springframework.ai.image.ImageResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class GeminiImageController {

    private final GeminiImageService geminiImageService;

    public GeminiImageController(GeminiImageService geminiImageService) {
        this.geminiImageService = geminiImageService;
    }

    @PostMapping("/generate-image")
    public ResponseEntity<ImageResponse> generateImage(
            @RequestParam String prompt) {

        ImageResponse response =
                geminiImageService.generateImage(prompt);

        return ResponseEntity.ok(response);
    }
}
*/
