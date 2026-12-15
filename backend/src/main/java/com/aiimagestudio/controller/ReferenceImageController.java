
package com.aiimagestudio.controller;

import com.aiimagestudio.entity.ReferenceImage;
import com.aiimagestudio.service.ReferenceImageService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import com.aiimagestudio.dto.ReferenceImageResponse;
import java.util.List;
import org.springframework.http.HttpHeaders;
import java.util.Optional;

@RestController
@RequestMapping("/api/reference-images")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://ai-powered-social-media-post-genera.vercel.app"
})

public class ReferenceImageController {

    private final ReferenceImageService service;

    public ReferenceImageController(ReferenceImageService service) {
        this.service = service;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<String> uploadImage(
            @RequestParam("name") String name,
            @RequestParam("image") MultipartFile image) throws IOException {

        ReferenceImage savedImage =
                service.saveReferenceImage(name, image);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body("Image uploaded successfully. ID: " + savedImage.getId());
    }


    @GetMapping
    public ResponseEntity<List<ReferenceImageResponse>> getAllImages() {

        List<ReferenceImageResponse> images =
                service.getAllReferenceImages();

        return ResponseEntity.ok(images);
    }


    @GetMapping("/{id}/image")
    public ResponseEntity<byte[]> getImage(@PathVariable Long id) {

        Optional<ReferenceImage> optionalImage =
                service.getReferenceImageById(id);

        if (optionalImage.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        ReferenceImage image = optionalImage.get();

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(image.getContentType()))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .body(image.getImageData());
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteReferenceImage(@PathVariable Long id) {

        boolean deleted = service.deleteReferenceImage(id);

        if (!deleted) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok("Reference image deleted successfully.");
    }


}
