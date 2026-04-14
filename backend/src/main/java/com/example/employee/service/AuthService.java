package com.example.employee.service;

import com.example.employee.dto.LoginRequest;
import com.example.employee.dto.LoginResponse;
import com.example.employee.dto.RegisterRequest;
import com.example.employee.entity.User;
import com.example.employee.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    public LoginResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            return LoginResponse.builder()
                    .message("用户名已存在")
                    .build();
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            return LoginResponse.builder()
                    .message("邮箱已被注册")
                    .build();
        }

        User user = User.builder()
                .username(request.getUsername())
                .password(request.getPassword())
                .email(request.getEmail())
                .build();

        userRepository.save(user);

        String token = generateToken(user);

        return LoginResponse.builder()
                .token(token)
                .username(user.getUsername())
                .email(user.getEmail())
                .message("注册成功")
                .build();
    }

    public LoginResponse login(LoginRequest request) {
        Optional<User> userOptional = userRepository.findByUsername(request.getUsername());

        if (userOptional.isEmpty()) {
            return LoginResponse.builder()
                    .message("用户名或密码错误")
                    .build();
        }

        User user = userOptional.get();

        if (!user.getPassword().equals(request.getPassword())) {
            return LoginResponse.builder()
                    .message("用户名或密码错误")
                    .build();
        }

        String token = generateToken(user);

        return LoginResponse.builder()
                .token(token)
                .username(user.getUsername())
                .email(user.getEmail())
                .message("登录成功")
                .build();
    }

    private String generateToken(User user) {
        return UUID.randomUUID().toString() + "_" + user.getId();
    }
}
