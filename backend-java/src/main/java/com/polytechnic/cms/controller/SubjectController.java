package com.polytechnic.cms.controller;

import com.polytechnic.cms.model.Subject;
import com.polytechnic.cms.repository.SubjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subjects")
public class SubjectController {

    @Autowired
    private SubjectRepository repository;

    @GetMapping
    public List<Subject> getAll() {
        return repository.findAll();
    }

    @GetMapping("/department/{deptName}")
    public List<Subject> getByDept(@PathVariable String deptName) {
        return repository.findByDepartmentName(deptName);
    }

    @PostMapping
    public Subject add(@RequestBody Subject subject) {
        return repository.save(subject);
    }
}
