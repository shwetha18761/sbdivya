package com.polytechnic.cms.controller;

import com.polytechnic.cms.model.AcademicCalendar;
import com.polytechnic.cms.repository.AcademicCalendarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/academic-calendar")
public class AcademicCalendarController {

    @Autowired
    private AcademicCalendarRepository repository;

    @GetMapping
    public List<AcademicCalendar> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public AcademicCalendar add(@RequestBody AcademicCalendar event) {
        return repository.save(event);
    }
}
