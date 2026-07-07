package com.blog.common;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
public class JwtUtils {

    private final SecretKey key;  //用来“签名 + 验证 token 是否被篡改”
    private final long expiration;  //控制 token 的“有效期”

    //@Value 的作用（重点）
    //读取配置文件（application.yml）
    public JwtUtils(@Value("${jwt.secret}") String secret,
                    @Value("${jwt.expiration}") long expiration) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8)); //生成密钥 key
//        把“字符串密钥”转换成 JWT 可用的加密密钥对象
//        secret.getBytes(UTF_8)把字符串转换成字节数组
//        Keys.hmacShaKeyFor(...)
//        jjwt 提供的方法
//        作用：
//        把 byte[] 转成 HMAC-SHA 加密用的 SecretKey
        this.expiration = expiration;
    }

    public String generateToken(Long userId, String username) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expiration);
        return Jwts.builder()
                .subject(String.valueOf(userId))
                .claim("username", username)// 设置 token 的数据包
                .issuedAt(now)// 设置 token 的生成时间
                .expiration(expiryDate)// 设置 token 的有效期
                .signWith(key)// 设置 token 的密钥
                .compact();//生成最终 token（字符串）
    }

    //解析 token
    public Claims parseToken(String token) {
        return Jwts.parser()
                .verifyWith(key)// 设置密钥
                .build()
                // 解析 token
                .parseSignedClaims(token)
                .getPayload();
    }
//    Claims 是什么？
//    就是 token 里的数据包：
//    {
//            "sub": "1",
//            "username": "admin",
//            "iat": 123456,
//            "exp": 123999
//    }

    //从 token 拿 userId
    public Long getUserIdFromToken(String token) {
        return Long.parseLong(parseToken(token).getSubject());
    }

    //验证 Token 是否有效
    public boolean validateToken(String token) {
        try {
            parseToken(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
