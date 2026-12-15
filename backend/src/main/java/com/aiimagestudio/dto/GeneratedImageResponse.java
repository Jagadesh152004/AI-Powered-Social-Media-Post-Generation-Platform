
package com.aiimagestudio.dto;

import java.time.LocalDateTime;

public record GeneratedImageResponse(
        Long id,
        String contentPrompt,
        String designPrompt,
        String platform,
        String model,
        Long referenceImageId,
        String contentType,
        LocalDateTime createdAt,
        String postDescription,
        String hashtags
) {
}
