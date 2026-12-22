
package com.civicai.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.civicai.entity.Complaint;
import com.civicai.entity.User;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    // Find all complaints submitted by a user
    List<Complaint> findByUser(User user);

    // Find a complaint by ID and its owner
    Optional<Complaint> findByIdAndUser(Long id, User user);
}
