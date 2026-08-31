package com.blog.controller;

import com.blog.common.JwtUtils;
import com.blog.common.Result;
import com.blog.entity.Comment;
import com.blog.service.CommentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@Tag(name = "评论管理", description = "博客评论相关接口")
@RestController
public class CommentController {

    @Autowired
    private CommentService commentService;

    @Autowired
    private JwtUtils jwtUtils;

    @Operation(summary = "查询文章的评论列表", description = "公开访问")
    @GetMapping("/articles/{articleId}/comments")
    public Result list(@Parameter(description = "文章ID") @PathVariable Long articleId) {
        return commentService.getCommentsByArticleId(articleId);
    }

    @Operation(summary = "发表评论", description = "需要登录，从 Token 中解析当前用户")
    @SecurityRequirement(name = "Bearer Token")
    @PostMapping("/articles/{articleId}/comments")
    public Result create(@Parameter(description = "Bearer Token", required = true)
                         @RequestHeader("Authorization") String authHeader,
                         @Parameter(description = "文章ID") @PathVariable Long articleId,
                         @Valid @RequestBody Comment comment) {
        String token = authHeader.substring(7);
        Long userId = jwtUtils.getUserIdFromToken(token);
        comment.setArticleId(articleId);
        return commentService.addComment(userId, comment);
    }

    @Operation(summary = "获取评论总数（管理端）", description = "需要登录")
    @SecurityRequirement(name = "Bearer Token")
    @GetMapping("/admin/comments/count")
    public Result count() {
        return commentService.getTotalCount();
    }
}
