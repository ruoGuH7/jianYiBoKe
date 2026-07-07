package com.blog.controller;

import com.blog.common.JwtUtils;
import com.blog.common.Result;
import com.blog.entity.Comment;
import com.blog.service.CommentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class CommentController {

    @Autowired
    private CommentService commentService;

    @Autowired
    private JwtUtils jwtUtils;

    @GetMapping("/articles/{articleId}/comments")
    public Result list(@PathVariable Long articleId) {
        return commentService.getCommentsByArticleId(articleId);
    }

    @PostMapping("/articles/{articleId}/comments")
    public Result create(@RequestHeader("Authorization") String authHeader,
                         @PathVariable Long articleId,
                         @Valid @RequestBody Comment comment) {
        String token = authHeader.substring(7);
        Long userId = jwtUtils.getUserIdFromToken(token);
        comment.setArticleId(articleId);
        return commentService.addComment(userId, comment);
    }

    @GetMapping("/admin/comments/count")
    public Result count() {
        return commentService.getTotalCount();
    }
}
