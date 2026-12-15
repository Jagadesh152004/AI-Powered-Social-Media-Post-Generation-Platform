
package com.aiimagestudio.repository;

import com.aiimagestudio.entity.GeneratedImage;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GeneratedImageRepository
        extends JpaRepository<GeneratedImage, Long> {

    // Retrieve generated images belonging to a conversation
    List<GeneratedImage> findByConversationId(Long conversationId);
}
