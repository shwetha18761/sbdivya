package com.polytechnic.cms.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalTime;

@Entity
@Table(name = "timetable")
@Data
public class TimetableEntry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String dayOfWeek; // e.g., MONDAY, TUESDAY
    private LocalTime startTime;
    private LocalTime endTime;
    private String roomNumber;

    @ManyToOne
    private Subject subject;

    @ManyToOne
    private User faculty;

    private String branch;
    private String section;
}
