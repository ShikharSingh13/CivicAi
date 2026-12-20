package com.civicai.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ComplaintFileService {

    private final Path uploadDirectory = Path.of("uploads");

    public String savePhoto(MultipartFile photo) throws IOException {

        Files.createDirectories(uploadDirectory);

        String originalFilename = photo.getOriginalFilename();
        String extension = "";

        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename.substring(
                    originalFilename.lastIndexOf(".")
            );
        }

        String fileName = UUID.randomUUID() + extension;

        Path filePath = uploadDirectory.resolve(fileName);

        Files.copy(
                photo.getInputStream(),
                filePath,
                StandardCopyOption.REPLACE_EXISTING
        );

        return "uploads/" + fileName;
    }
}