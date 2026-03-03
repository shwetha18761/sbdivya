package com.polytechnic.cms.controller;

import com.polytechnic.cms.model.TimetableEntry;
import com.polytechnic.cms.repository.TimetableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/timetable")
public class TimetableController {

    @Autowired
    private TimetableRepository repository;

    @GetMapping
    public List<TimetableEntry> getTimetable(@RequestParam String branch, @RequestParam String section) {
        return repository.findByBranchAndSection(branch, section);
    }

    @PostMapping
    public TimetableEntry addEntry(@RequestBody TimetableEntry entry) {
        return repository.save(entry);
    }
}
