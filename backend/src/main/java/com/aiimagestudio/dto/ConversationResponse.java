
package com.aiimagestudio.dto;

import java.time.LocalDateTime;
import java.util.List;

public record ConversationResponse(

        Long id,
        String title,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        List<GeneratedImageSummary> generatedImages

) {
}
