
package com.civicai.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.civicai.entity.Complaint;
import com.civicai.service.ComplaintService;

import com.civicai.service.ComplaintFileService;
import java.io.IOException;

import lombok.RequiredArgsConstructor;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintService complaintService;
    private final ComplaintFileService complaintFileService;

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<Complaint> createComplaint(
            @RequestParam String category,
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam String state,
            @RequestParam String city,
            @RequestParam String pinCode,
            @RequestParam String locationDetails,
            @RequestParam(required = false) MultipartFile photo) throws IOException {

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

        Complaint savedComplaint = complaintService.saveComplaint(complaint);

        return new ResponseEntity<>(savedComplaint, HttpStatus.CREATED);
    }
    @PostMapping("/upload")
    public ResponseEntity<String> uploadPhoto(
            @RequestParam("photo") MultipartFile photo) {

        if (photo.isEmpty()) {
            return ResponseEntity.badRequest().body("Please select a photo!");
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
    @GetMapping
    public ResponseEntity<List<Complaint>> getAllComplaints() {

        List<Complaint> complaints = complaintService.getAllComplaints();

        return ResponseEntity.ok(complaints);
    }
    @GetMapping("/{id}")
    public ResponseEntity<Complaint> getComplaintById(@PathVariable Long id) {

        return complaintService.getComplaintById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
