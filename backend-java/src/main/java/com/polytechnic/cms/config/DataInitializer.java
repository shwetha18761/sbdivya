package com.polytechnic.cms.config;

import com.polytechnic.cms.model.Role;
import com.polytechnic.cms.model.User;
import com.polytechnic.cms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            // Admin
            userRepository.save(User.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("1234"))
                    .role(Role.ADMIN)
                    .fullName("System Administrator")
                    .build());

            // Faculty
            String[] facultyNames = { "faculty_user", "manjusree", "ramesh", "wahida", "nasrin", "sunil", "shreedar",
                    "hasib", "supriya", "bindu", "rafiq" };
            for (String f : facultyNames) {
                userRepository.save(User.builder()
                        .username(f)
                        .password(passwordEncoder.encode("1234"))
                        .role(Role.FACULTY)
                        .fullName(f.toUpperCase())
                        .branch("CSE")
                        .build());
            }

            // HODs
            userRepository.save(User.builder().username("jaffer").password(passwordEncoder.encode("1234"))
                    .role(Role.HOD).fullName("JAFFER").branch("CSE").build());
            userRepository.save(User.builder().username("robert").password(passwordEncoder.encode("1234"))
                    .role(Role.HOD).fullName("ROBERT").branch("MECHANICAL").build());
            userRepository.save(User.builder().username("hod_user").password(passwordEncoder.encode("1234"))
                    .role(Role.HOD).fullName("HOD USER").build());

            // Sample Students (CSE Section A)
            userRepository.save(User.builder().username("A KAVITHA").password(passwordEncoder.encode("459CS25001"))
                    .role(Role.STUDENT).regNumber("459CS25001").branch("CSE").section("A").build());
            userRepository.save(User.builder().username("ABHISHEKA").password(passwordEncoder.encode("459CS25002"))
                    .role(Role.STUDENT).regNumber("459CS25002").branch("CSE").section("A").build());
            userRepository
                    .save(User.builder().username("MD AYAAN BASHA N").password(passwordEncoder.encode("459CS25064"))
                            .role(Role.STUDENT).regNumber("459CS25064").branch("CSE").section("B").build());

            System.out.println("Database seeded with credentials from credential.md");
        }
    }
}
