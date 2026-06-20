package com.blog.controller;

import com.blog.common.Result;
import com.blog.dto.LoginDto;
import com.blog.dto.RegisterDto;
import com.blog.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public Result login(@Valid @RequestBody LoginDto loginDto) {
        return userService.login(loginDto);
    }

    @PostMapping("/register")
    public Result register(@Valid @RequestBody RegisterDto registerDto) {
        return userService.register(registerDto);
    }
}
