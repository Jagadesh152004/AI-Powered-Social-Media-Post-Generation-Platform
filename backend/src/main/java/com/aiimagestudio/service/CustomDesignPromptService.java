
package com.aiimagestudio.service;

import com.aiimagestudio.entity.CustomDesignPrompt;
import com.aiimagestudio.repository.CustomDesignPromptRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomDesignPromptService {

    private final CustomDesignPromptRepository repository;

    public CustomDesignPromptService(CustomDesignPromptRepository repository) {
        this.repository = repository;
    }

    // Create a new custom design prompt
    public CustomDesignPrompt createPrompt(CustomDesignPrompt prompt) {

        validatePrompt(prompt);

        return repository.save(prompt);
    }

    // Retrieve all custom design prompts
    public List<CustomDesignPrompt> getAllPrompts() {

        return repository.findAll();
    }

    // Retrieve a prompt by ID
    public CustomDesignPrompt getPromptById(Long id) {

        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Custom design prompt not found with ID: " + id
                ));
    }

    // Update an existing prompt
    public CustomDesignPrompt updatePrompt(Long id, CustomDesignPrompt updatedPrompt) {

        CustomDesignPrompt existingPrompt = getPromptById(id);

        validatePrompt(updatedPrompt);

        existingPrompt.setName(updatedPrompt.getName().trim());
        existingPrompt.setDesignPrompt(updatedPrompt.getDesignPrompt().trim());

        return repository.save(existingPrompt);
    }

    // Delete a prompt
    public void deletePrompt(Long id) {

        CustomDesignPrompt existingPrompt = getPromptById(id);

        repository.delete(existingPrompt);
    }

    // Validate prompt details
    private void validatePrompt(CustomDesignPrompt prompt) {

        if (prompt.getName() == null || prompt.getName().isBlank()) {
            throw new IllegalArgumentException("Prompt name is required");
        }

        if (prompt.getName().trim().length() > 100) {
            throw new IllegalArgumentException("Prompt name cannot exceed 100 characters");
        }

        if (prompt.getDesignPrompt() == null || prompt.getDesignPrompt().isBlank()) {
            throw new IllegalArgumentException("Design prompt is required");
        }
    }
}
