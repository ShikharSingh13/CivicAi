
package com.civicai.controller;

import java.io.IOException;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.civicai.entity.Complaint;
import com.civicai.entity.User;
import com.civicai.service.ComplaintService;
import com.civicai.service.ComplaintFileService;
import com.civicai.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintService complaintService;
    private final ComplaintFileService complaintFileService;
    private final UserService userService;

    // Create complaint - USER only
    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<?> createComplaint(
            @RequestParam String category,
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam String state,
            @RequestParam String city,
            @RequestParam String pinCode,
            @RequestParam String locationDetails,
            @RequestParam(required = false) MultipartFile photo,
            Authentication authentication) throws IOException {
    	System.out.println("USER AUTHORITIES: " + authentication.getAuthorities());
        if (!authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_USER"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only USER can submit complaints!");
        }

        User user = userService.getUserByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Complaint complaint = new Complaint();

        complaint.setCategory(category);
        complaint.setTitle(title);
        complaint.setDescription(description);
        complaint.setState(state);
        complaint.setCity(city);
        complaint.setPinCode(pinCode);
        complaint.setLocationDetails(locationDetails);

        if (photo != null && !photo.isEmpty()) {
            String photoPath = complaintFileService.savePhoto(photo);
            complaint.setPhotoPath(photoPath);
        }

        Complaint savedComplaint =
                complaintService.saveComplaint(complaint, user);

        return new ResponseEntity<>(savedComplaint, HttpStatus.CREATED);
    }

    // Upload photo - USER only
    @PostMapping("/upload")
    public ResponseEntity<?> uploadPhoto(
            @RequestParam("photo") MultipartFile photo,
            Authentication authentication) {

        if (!authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_USER"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only USER can upload complaint photos!");
        }

        if (photo.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body("Please select a photo!");
        }

        try {
            String photoPath = complaintFileService.savePhoto(photo);
            return ResponseEntity.ok(
                    "Photo uploaded successfully! Path: " + photoPath
            );
        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body("Photo upload failed!");
        }
    }

    // Get all complaints - ADMIN only
    @GetMapping
    public ResponseEntity<?> getAllComplaints(
            Authentication authentication) {

        if (!authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("Only ADMIN can view all complaints!");
        }

        List<Complaint> complaints =
                complaintService.getAllComplaints();

        return ResponseEntity.ok(complaints);
    }

    // Get complaint by ID - ADMIN or complaint owner USER
    @GetMapping("/{id}")
    public ResponseEntity<?> getComplaintById(
            @PathVariable Long id,
            Authentication authentication) {

        boolean isAdmin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        if (isAdmin) {
            return complaintService.getComplaintById(id)
                    .<ResponseEntity<?>>map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }

        User user = userService.getUserByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        return complaintService.getComplaintByIdAndUser(id, user)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
