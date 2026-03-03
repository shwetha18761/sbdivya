package com.polytechnic.cms.controller;

import com.polytechnic.cms.model.Mark;
import com.polytechnic.cms.repository.MarkRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarkController {

    @Autowired
    private MarkRepository repository;

    @GetMapping("/student/{username}")
    public List<Mark> getStudentMarks(@PathVariable String username) {
        return repository.findByStudentUsername(username);
    }

    @PostMapping
    public Mark addMark(@RequestBody Mark mark) {
        return repository.save(mark);
    }
}
