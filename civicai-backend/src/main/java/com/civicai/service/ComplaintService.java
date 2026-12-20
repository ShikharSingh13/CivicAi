
package com.civicai.service;

import org.springframework.stereotype.Service;

import com.civicai.entity.Complaint;
import com.civicai.repository.ComplaintRepository;

import lombok.RequiredArgsConstructor;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;

    public Complaint saveComplaint(Complaint complaint) {
        return complaintRepository.save(complaint);
    }
    public java.util.List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }
    public Optional<Complaint> getComplaintById(Long id) {
        return complaintRepository.findById(id);
    }
}
