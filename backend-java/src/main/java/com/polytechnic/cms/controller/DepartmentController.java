package com.polytechnic.cms.controller;

import com.polytechnic.cms.model.Department;
import com.polytechnic.cms.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {

    @Autowired
    private DepartmentRepository repository;

    @GetMapping
    public List<Department> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public Department add(@RequestBody Department dept) {
        return repository.save(dept);
    }
}
