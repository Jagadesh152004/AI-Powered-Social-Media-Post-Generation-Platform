
package com.aiimagestudio.dto;

import java.time.LocalDateTime;

public record GeneratedImageSummary(

        Long id,
        String contentPrompt,
        String platform,
        String contentType,
        String postDescription,
        String hashtags,
        LocalDateTime createdAt

) {
}
