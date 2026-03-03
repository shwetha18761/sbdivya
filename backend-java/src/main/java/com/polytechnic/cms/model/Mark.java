package com.polytechnic.cms.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "marks")
@Data
public class Mark {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double score;
    private String examType; // e.g., TEST1, TEST2, SEMESTER

    @ManyToOne
    private User student;

    @ManyToOne
    private Subject subject;
}
