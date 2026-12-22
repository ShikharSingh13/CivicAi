
package com.civicai.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.civicai.entity.Complaint;
import com.civicai.entity.User;
import com.civicai.repository.ComplaintRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;

    // Save complaint with logged-in user
    public Complaint saveComplaint(Complaint complaint, User user) {
        complaint.setUser(user);
        return complaintRepository.save(complaint);
    }

    // Get all complaints (Admin)
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    // Get complaints submitted by a particular user
    public List<Complaint> getComplaintsByUser(User user) {
        return complaintRepository.findByUser(user);
    }

    // Get complaint by ID (Admin)
    public Optional<Complaint> getComplaintById(Long id) {
        return complaintRepository.findById(id);
    }

    // Get complaint only if it belongs to the given user
    public Optional<Complaint> getComplaintByIdAndUser(Long id, User user) {
        return complaintRepository.findByIdAndUser(id, user);
    }
}
