package com.blog.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.blog.common.Result;
import com.blog.dto.LoginDto;
import com.blog.dto.RegisterDto;
import com.blog.entity.User;

public interface UserService extends IService<User> {
    Result login(LoginDto loginDto);
    Result register(RegisterDto registerDto);
    User findByUsername(String username);
}
