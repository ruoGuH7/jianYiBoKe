package com.blog.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.blog.common.JwtUtils;
import com.blog.common.Result;
import com.blog.dto.LoginDto;
import com.blog.dto.RegisterDto;
import com.blog.entity.User;
import com.blog.mapper.UserMapper;
import com.blog.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    @Override
    public Result login(LoginDto loginDto) {
        User user = findByUsername(loginDto.getUsername());
        if (user == null) {
            return Result.error("用户名或密码错误");
        }
        if (!passwordEncoder.matches(loginDto.getPassword(), user.getPassword())) {
            return Result.error("用户名或密码错误");
        }
        //生成token
        String token = jwtUtils.generateToken(user.getId(), user.getUsername());
        user.setPassword(null);
        Map<String, Object> data = new HashMap<>();
        data.put("token", token);
        data.put("user", user);
        return Result.success("登录成功", data);
    }

    @Override
    public Result register(RegisterDto registerDto) {
        User existUser = findByUsername(registerDto.getUsername());
        if (existUser != null) {
            return Result.error("用户名已存在");
        }
        User user = new User();
        user.setUsername(registerDto.getUsername());//设置字段
        user.setPassword(passwordEncoder.encode(registerDto.getPassword()));//密码加密（重点）
        user.setNickname(registerDto.getNickname() != null ? registerDto.getNickname() : registerDto.getUsername());
        user.setEmail(registerDto.getEmail());
        user.setRole("USER");
        save(user); //把一个对象直接插入数据库（新增用户）
        user.setPassword(null);//密码不返回给前端
        return Result.success("注册成功", user);
    }

    @Override
    public User findByUsername(String username) {
        LambdaQueryWrapper<User> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(User::getUsername, username);
        return getOne(wrapper); //根据条件查询一条记录
    }
}
