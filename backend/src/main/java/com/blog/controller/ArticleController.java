package com.blog.controller;

import com.blog.common.JwtUtils;
import com.blog.common.Result;
import com.blog.dto.ArticleDto;
import com.blog.service.ArticleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/articles")
public class ArticleController {

    @Autowired
    private ArticleService articleService;

    @Autowired
    private JwtUtils jwtUtils;

    @GetMapping
    public Result list(@RequestParam(defaultValue = "1") Integer page,
                       @RequestParam(defaultValue = "10") Integer size,
                       @RequestParam(required = false) Long categoryId,
                       @RequestParam(required = false) Long tagId,
                       @RequestParam(required = false) String keyword) {
        return articleService.getArticlePage(page, size, categoryId, tagId, keyword);
    }

    @GetMapping("/admin")
    public Result adminList(@RequestParam(defaultValue = "1") Integer page,
                             @RequestParam(defaultValue = "10") Integer size,
                             @RequestParam(required = false) Long categoryId,
                             @RequestParam(required = false) String keyword) {
        return articleService.getAdminArticlePage(page, size, categoryId, keyword);
    }

    @GetMapping("/{id}")
    public Result detail(@PathVariable Long id) {
        return articleService.getArticleDetail(id);
    }

    @PostMapping
    public Result create(@RequestHeader("Authorization") String authHeader,
                         @Valid @RequestBody ArticleDto dto) {
        String token = authHeader.substring(7);
        Long userId = jwtUtils.getUserIdFromToken(token);
        return articleService.createArticle(userId, dto);
    }

    @PutMapping("/{id}")
    public Result update(@PathVariable Long id, @Valid @RequestBody ArticleDto dto) {
        return articleService.updateArticle(id, dto);
    }

    @DeleteMapping("/{id}")
    public Result delete(@PathVariable Long id) {
        return articleService.deleteArticle(id);
    }
}
