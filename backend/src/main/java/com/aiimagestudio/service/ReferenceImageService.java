
package com.aiimagestudio.service;

import com.aiimagestudio.entity.ReferenceImage;
import com.aiimagestudio.repository.ReferenceImageRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.aiimagestudio.dto.ReferenceImageResponse;
import java.util.Optional;
import java.util.List;

import java.io.IOException;

@Service
public class ReferenceImageService {

    private final ReferenceImageRepository repository;

    public ReferenceImageService(ReferenceImageRepository repository) {
        this.repository = repository;
    }


    public ReferenceImage saveReferenceImage(String name, MultipartFile image)
            throws IOException {

        // 1. Check image name
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Image name is required");
        }

        // 2. Check uploaded file
        if (image == null || image.isEmpty()) {
            throw new IllegalArgumentException("Please select an image");
        }

        // 3. Check image content type
        String contentType = image.getContentType();

        if (contentType == null || !contentType.startsWith("image/")) {
            throw new IllegalArgumentException("Only image files are allowed");
        }

        // 4. Create entity
        ReferenceImage referenceImage = new ReferenceImage();

        referenceImage.setName(name);
        referenceImage.setImageData(image.getBytes());
        referenceImage.setContentType(contentType);

        // 5. Save to PostgreSQL
        return repository.save(referenceImage);
    }



    public List<ReferenceImageResponse> getAllReferenceImages() {

        return repository.findAll()
                .stream()
                .map(image -> new ReferenceImageResponse(
                        image.getId(),
                        image.getName(),
                        image.getContentType()
                ))
                .toList();
    }

    public Optional<ReferenceImage> getReferenceImageById(Long id) {
        return repository.findById(id);
    }

    public boolean deleteReferenceImage(Long id) {

        if (!repository.existsById(id)) {
            return false;
        }

        repository.deleteById(id);

        return true;
    }
}
