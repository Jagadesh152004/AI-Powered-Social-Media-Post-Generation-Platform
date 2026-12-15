
package com.aiimagestudio.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "generated_images")
public class GeneratedImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String contentPrompt;

    @Column(columnDefinition = "TEXT")
    private String designPrompt;

    @Column(name = "image_data", columnDefinition = "BYTEA", nullable = false)
    private byte[] imageData;

    @Column(name = "content_type", nullable = false)
    private String contentType;

    @Column(name = "post_description", columnDefinition = "TEXT")
    private String postDescription;

    @Column(columnDefinition = "TEXT")
    private String hashtags;

    private String model;

    private String platform;

    private Long referenceImageId;

    // Conversation relationship
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "conversation_id")
    @ToString.Exclude
    private Conversation conversation;

    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
