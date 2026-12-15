
package com.aiimagestudio.controller;

import com.aiimagestudio.entity.CustomDesignPrompt;
import com.aiimagestudio.service.CustomDesignPromptService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/custom-design-prompts")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://ai-powered-social-media-post-genera.vercel.app"
})
public class CustomDesignPromptController {

    private final CustomDesignPromptService service;

    public CustomDesignPromptController(CustomDesignPromptService service) {
        this.service = service;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<CustomDesignPrompt> createPrompt(
            @RequestBody CustomDesignPrompt prompt) {

        CustomDesignPrompt savedPrompt = service.createPrompt(prompt);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedPrompt);
    }

    // READ ALL
    @GetMapping
    public ResponseEntity<List<CustomDesignPrompt>> getAllPrompts() {

        return ResponseEntity.ok(service.getAllPrompts());
    }

    // READ BY ID
    @GetMapping("/{id}")
    public ResponseEntity<CustomDesignPrompt> getPromptById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getPromptById(id));
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<CustomDesignPrompt> updatePrompt(
            @PathVariable Long id,
            @RequestBody CustomDesignPrompt prompt) {

        return ResponseEntity.ok(service.updatePrompt(id, prompt));
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePrompt(@PathVariable Long id) {

        service.deletePrompt(id);

        return ResponseEntity.noContent().build();
    }
}
