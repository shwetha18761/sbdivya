package com.polytechnic.cms.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "academic_calendar")
@Data
public class AcademicCalendar {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String eventName;
    private LocalDate startDate;
    private LocalDate endDate;
    private String type; // e.g., HOLIDAY, EXAM, EVENT, BREAK
    private String semester; // e.g., FIRST, SECOND
}
