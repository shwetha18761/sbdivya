package com.polytechnic.cms.repository;

import com.polytechnic.cms.model.TimetableEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TimetableRepository extends JpaRepository<TimetableEntry, Long> {
    List<TimetableEntry> findByBranchAndSection(String branch, String section);
}
