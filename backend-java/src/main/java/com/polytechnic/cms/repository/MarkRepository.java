package com.polytechnic.cms.repository;

import com.polytechnic.cms.model.Mark;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MarkRepository extends JpaRepository<Mark, Long> {
    List<Mark> findByStudentUsername(String username);
}
