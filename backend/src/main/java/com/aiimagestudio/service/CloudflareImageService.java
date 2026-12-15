
package com.aiimagestudio.service;

import com.aiimagestudio.entity.GeneratedImage;
import com.aiimagestudio.entity.ReferenceImage;
import com.aiimagestudio.repository.GeneratedImageRepository;
import com.aiimagestudio.repository.ReferenceImageRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.http.client.MultipartBodyBuilder;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;

import javax.imageio.ImageIO;
import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;
import java.util.Map;

import com.aiimagestudio.entity.Conversation;
import com.aiimagestudio.repository.ConversationRepository;
import java.time.LocalDateTime;

@Service
public class CloudflareImageService {

    private final WebClient webClient;
    private final String accountId;
    private final String model;

    private final ConversationRepository conversationRepository;

    private final ReferenceImageRepository referenceImageRepository;
    private final GeneratedImageRepository generatedImageRepository;
    private final CloudflareCaptionService captionService;

    public CloudflareImageService(
            WebClient cloudflareWebClient,
            ReferenceImageRepository referenceImageRepository,
            GeneratedImageRepository generatedImageRepository,
            ConversationRepository conversationRepository,
            CloudflareCaptionService captionService,
            @Value("${cloudflare.account-id}") String accountId,
            @Value("${cloudflare.ai.model}") String model) {

        this.webClient = cloudflareWebClient;
        this.referenceImageRepository = referenceImageRepository;
        this.generatedImageRepository = generatedImageRepository;
        this.conversationRepository = conversationRepository;
        this.captionService = captionService;
        this.accountId = accountId;
        this.model = model;
    }

    // Existing text-to-image method
    public byte[] generateImage(String prompt) {

        byte[] image = callCloudflare(prompt, null);

        saveGeneratedImage(
                prompt, null, "Not specified",
                null, image, null, null, null
        );

        return image;
    }

    // Existing reference-image method
    public byte[] generateImage(String prompt, Long referenceImageId) {

        ReferenceImage referenceImage = getReferenceImage(referenceImageId);

        byte[] resizedImage = resizeImage(referenceImage.getImageData());

        byte[] image = callCloudflare(prompt, resizedImage);

        saveGeneratedImage(
                prompt, null, "Not specified",
                referenceImageId, image, null, null, null
        );

        return image;
    }

    // Option 1: Custom design prompt + post content
// Backward-compatible method
    public byte[] generatePostWithCustomDesign(
            String contentPrompt,
            String designPrompt,
            String platform) {

        return generatePostWithCustomDesign(
                contentPrompt, designPrompt, platform, null
        );
    }

    // Generate post inside a conversation
    public byte[] generatePostWithCustomDesign(
            String contentPrompt,
            String designPrompt,
            String platform,
            Long conversationId) {

        validatePostInputs(contentPrompt, platform);

        if (designPrompt == null || designPrompt.isBlank()) {
            throw new IllegalArgumentException(
                    "Design prompt is required"
            );
        }

        String finalPrompt = buildPostPrompt(
                contentPrompt, designPrompt, platform
        );

        byte[] image = callCloudflare(finalPrompt, null);

        String captionResult = captionService.generateCaption(
                image, contentPrompt, platform
        );

        CaptionParts captionParts = parseCaption(captionResult);

        saveGeneratedImage(
                contentPrompt,
                designPrompt,
                platform,
                null,
                image,
                captionParts.description(),
                captionParts.hashtags(),
                conversationId
        );

        return image;
    }

    // Option 2: Reference image + post content
    // Backward-compatible method
    public byte[] generatePostWithReference(
            String contentPrompt,
            String platform,
            Long referenceImageId) {

        return generatePostWithReference(
                contentPrompt, platform, referenceImageId, null
        );
    }

    // Generate post inside a conversation
    public byte[] generatePostWithReference(
            String contentPrompt,
            String platform,
            Long referenceImageId,
            Long conversationId) {

        validatePostInputs(contentPrompt, platform);

        ReferenceImage referenceImage = getReferenceImage(referenceImageId);

        byte[] resizedImage = resizeImage(
                referenceImage.getImageData()
        );

        String finalPrompt = buildPostPrompt(
                contentPrompt, null, platform
        );

        byte[] image = callCloudflare(finalPrompt, resizedImage);

        String captionResult = captionService.generateCaption(
                image, contentPrompt, platform
        );

        CaptionParts captionParts = parseCaption(captionResult);

        saveGeneratedImage(
                contentPrompt,
                null,
                platform,
                referenceImageId,
                image,
                captionParts.description(),
                captionParts.hashtags(),
                conversationId
        );

        return image;
    }

    // Separate caption and hashtags
    private CaptionParts parseCaption(String result) {

        if (result == null || result.isBlank()) {
            throw new RuntimeException(
                    "Caption response is empty"
            );
        }

        String upperResult = result.toUpperCase();

        int captionIndex = upperResult.indexOf("CAPTION:");
        int hashtagsIndex = upperResult.indexOf("HASHTAGS:");

        if (captionIndex == -1 || hashtagsIndex == -1
                || hashtagsIndex <= captionIndex) {

            // Preserve the generated response if labels are missing
            return new CaptionParts(result.trim(), "");
        }

        String description = result.substring(
                captionIndex + "CAPTION:".length(),
                hashtagsIndex
        ).trim();

        String hashtags = result.substring(
                hashtagsIndex + "HASHTAGS:".length()
        ).trim();

        return new CaptionParts(description, hashtags);
    }

    private record CaptionParts(
            String description,
            String hashtags) {
    }

    // Build the final image-generation prompt
    private String buildPostPrompt(
            String contentPrompt,
            String designPrompt,
            String platform) {

        StringBuilder prompt = new StringBuilder();

        prompt.append("Create a professional social media post image ")
                .append("for ").append(platform).append(". ");

        if (designPrompt != null && !designPrompt.isBlank()) {

            prompt.append("Visual design instructions: ")
                    .append(designPrompt).append(". ");

        } else {

            prompt.append("Use the supplied reference image as the ")
                    .append("visual design guide. Follow its overall ")
                    .append("layout, color palette, typography style, ")
                    .append("and visual composition, while creating ")
                    .append("a new post. ");
        }

        prompt.append("Post content to communicate: ")
                .append(contentPrompt).append(". ");

        prompt.append("Make the content clear, readable, well arranged, ")
                .append("and visually suitable for the platform.");

        return prompt.toString();
    }

    // Save generated image, description and hashtags in PostgreSQL
    // Save generated image and associate it with a conversation

    // Save generated image, description, hashtags and conversation details
    private void saveGeneratedImage(
            String contentPrompt,
            String designPrompt,
            String platform,
            Long referenceImageId,
            byte[] imageBytes,
            String postDescription,
            String hashtags,
            Long conversationId) {

        // Create a new GeneratedImage object
        GeneratedImage generatedImage = new GeneratedImage();

        // Set image details
        generatedImage.setContentPrompt(contentPrompt);
        generatedImage.setDesignPrompt(designPrompt);
        generatedImage.setPlatform(platform);
        generatedImage.setReferenceImageId(referenceImageId);
        generatedImage.setImageData(imageBytes);
        generatedImage.setContentType("image/png");
        generatedImage.setModel(model);

        // Set generated caption and hashtags
        generatedImage.setPostDescription(postDescription);
        generatedImage.setHashtags(hashtags);

        // Associate image with conversation if conversationId is provided
        if (conversationId != null) {

            Conversation conversation = conversationRepository
                    .findById(conversationId)
                    .orElseThrow(() -> new RuntimeException(
                            "Conversation not found: " + conversationId
                    ));

            generatedImage.setConversation(conversation);

            // Update conversation's last modified time
            conversation.setUpdatedAt(LocalDateTime.now());

            conversationRepository.save(conversation);
        }

        // Save generated image in PostgreSQL
        generatedImageRepository.save(generatedImage);
    }


    // Retrieve reference image from PostgreSQL
    private ReferenceImage getReferenceImage(Long referenceImageId) {

        if (referenceImageId == null) {
            throw new IllegalArgumentException(
                    "Reference image ID is required"
            );
        }

        return referenceImageRepository.findById(referenceImageId)
                .orElseThrow(() -> new RuntimeException(
                        "Reference image not found: " + referenceImageId
                ));
    }

    private void validatePostInputs(
            String contentPrompt,
            String platform) {

        if (contentPrompt == null || contentPrompt.isBlank()) {
            throw new IllegalArgumentException(
                    "Post content cannot be empty"
            );
        }

        if (platform == null || platform.isBlank()) {
            throw new IllegalArgumentException(
                    "Platform cannot be empty"
            );
        }
    }

    // Send image-generation request to Cloudflare FLUX
    private byte[] callCloudflare(
            String prompt,
            byte[] referenceImage) {

        if (prompt == null || prompt.isBlank()) {
            throw new IllegalArgumentException(
                    "Prompt cannot be empty"
            );
        }

        String url = "https://api.cloudflare.com/client/v4/accounts/"
                + accountId + "/ai/run/" + model;

        MultipartBodyBuilder bodyBuilder = new MultipartBodyBuilder();

        bodyBuilder.part("prompt", prompt);
        bodyBuilder.part("width", "1024");
        bodyBuilder.part("height", "1024");

        if (referenceImage != null) {

            ByteArrayResource imageResource =
                    new ByteArrayResource(referenceImage) {

                        @Override
                        public String getFilename() {
                            return "reference.png";
                        }
                    };

            bodyBuilder.part("input_image_0", imageResource)
                    .contentType(MediaType.IMAGE_PNG);
        }

        Map<String, Object> response = webClient.post()
                .uri(url)
                .contentType(MediaType.MULTIPART_FORM_DATA)
                .body(BodyInserters.fromMultipartData(bodyBuilder.build()))
                .retrieve()
                .bodyToMono(
                        new ParameterizedTypeReference<
                                Map<String, Object>>() {}
                )
                .block();

        if (response == null || response.get("result") == null) {
            throw new RuntimeException(
                    "Cloudflare response does not contain result"
            );
        }

        Object resultObject = response.get("result");

        if (!(resultObject instanceof Map<?, ?> result)) {
            throw new RuntimeException(
                    "Invalid Cloudflare result format"
            );
        }

        Object image = result.get("image");

        if (image == null) {
            throw new RuntimeException(
                    "Cloudflare result does not contain image"
            );
        }

        return Base64.getDecoder().decode(image.toString());
    }

    // Resize reference image to less than 512 x 512
    private byte[] resizeImage(byte[] originalImage) {

        try {

            BufferedImage source = ImageIO.read(
                    new ByteArrayInputStream(originalImage)
            );

            if (source == null) {
                throw new IllegalArgumentException(
                        "Unsupported reference image format"
                );
            }

            int originalWidth = source.getWidth();
            int originalHeight = source.getHeight();

            double scale = Math.min(
                    511.0 / originalWidth,
                    511.0 / originalHeight
            );

            scale = Math.min(scale, 1.0);

            int newWidth = Math.max(
                    1, (int) (originalWidth * scale)
            );

            int newHeight = Math.max(
                    1, (int) (originalHeight * scale)
            );

            BufferedImage resized = new BufferedImage(
                    newWidth,
                    newHeight,
                    BufferedImage.TYPE_INT_RGB
            );

            Graphics2D graphics = resized.createGraphics();

            graphics.setRenderingHint(
                    RenderingHints.KEY_INTERPOLATION,
                    RenderingHints.VALUE_INTERPOLATION_BICUBIC
            );

            graphics.drawImage(
                    source, 0, 0, newWidth, newHeight, null
            );

            graphics.dispose();

            ByteArrayOutputStream output = new ByteArrayOutputStream();

            ImageIO.write(resized, "png", output);

            return output.toByteArray();

        } catch (IOException exception) {

            throw new RuntimeException(
                    "Failed to resize reference image", exception
            );
        }
    }
}
