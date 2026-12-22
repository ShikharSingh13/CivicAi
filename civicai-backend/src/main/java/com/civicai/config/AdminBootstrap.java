
package com.civicai.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.civicai.entity.User;
import com.civicai.repository.UserRepository;
import com.civicai.service.UserService;

@Component
public class AdminBootstrap implements CommandLineRunner {

    private final UserService userService;
    private final UserRepository userRepository;

    @Value("${CIVICAI_ADMIN_FULL_NAME:}")
    private String fullName;

    @Value("${CIVICAI_ADMIN_EMAIL:}")
    private String email;

    @Value("${CIVICAI_ADMIN_MOBILE:}")
    private String mobile;

    @Value("${CIVICAI_ADMIN_PASSWORD:}")
    private String password;

    public AdminBootstrap(UserService userService,
                          UserRepository userRepository) {
        this.userService = userService;
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {

        if (fullName.isBlank() || email.isBlank()
                || mobile.isBlank() || password.isBlank()) {
            System.out.println("Admin environment variables not configured.");
            return;
        }

        if (userRepository.existsByEmail(email)) {
            System.out.println("Admin account already exists.");
            return;
        }

        User admin = new User();
        admin.setFullName(fullName);
        admin.setEmail(email);
        admin.setMobile(mobile);
        admin.setPassword(password);

        userService.createAdminAccount(admin);

        System.out.println("Initial Admin account created successfully.");
    }
}
