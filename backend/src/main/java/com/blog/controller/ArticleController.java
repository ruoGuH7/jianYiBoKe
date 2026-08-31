package com.blog.controller;

import com.blog.common.JwtUtils;
import com.blog.common.Result;
import com.blog.dto.ArticleDto;
import com.blog.service.ArticleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
//import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@Tag(name = "文章管理", description = "博客文章相关接口")

@RestController
@RequestMapping("/articles")
public class ArticleController {

    @Autowired
    private ArticleService articleService;

    @Autowired
    private JwtUtils jwtUtils;

    @Operation(summary = "分页查询文章列表", description = "支持按分类、标签、关键字筛选，公开访问")
    @GetMapping
    public Result list(@Parameter(description = "页码", example = "1")
                       @RequestParam(defaultValue = "1") Integer page,
                       @Parameter(description = "每页条数", example = "10")
                       @RequestParam(defaultValue = "10") Integer size,
                       @Parameter(description = "分类ID（可选）")
                       @RequestParam(required = false) Long categoryId,
                       @Parameter(description = "标签ID（可选）")
                       @RequestParam(required = false) Long tagId,
                       @Parameter(description = "标题关键字（可选）")
                       @RequestParam(required = false) String keyword) {
        return articleService.getArticlePage(page, size, categoryId, tagId, keyword);
    }

    @Operation(summary = "分页查询文章列表（管理端）", description = "查询所有状态的文章")
    @GetMapping("/admin")
    public Result adminList(@Parameter(description = "页码", example = "1")
                            @RequestParam(defaultValue = "1") Integer page,
                            @Parameter(description = "每页条数", example = "10")
                            @RequestParam(defaultValue = "10") Integer size,
                            @Parameter(description = "分类ID（可选）")
                            @RequestParam(required = false) Long categoryId,
                            @Parameter(description = "标题关键字（可选）")
                            @RequestParam(required = false) String keyword) {
        return articleService.getAdminArticlePage(page, size, categoryId, keyword);
    }

    @Operation(summary = "获取文章详情", description = "根据文章ID查询文章详细信息")
    @GetMapping("/{id}")
    public Result detail(@Parameter(description = "文章ID") @PathVariable Long id) {
        return articleService.getArticleDetail(id);
    }

    @Operation(summary = "创建文章", description = "需要登录，从 Token 中解析当前用户")
    @SecurityRequirement(name = "Bearer Token")
    @PostMapping
    public Result create(@Parameter(description = "Bearer Token", required = true)
                         @RequestHeader("Authorization") String authHeader,
                         @Valid @RequestBody ArticleDto dto) {
        String token = authHeader.substring(7);
        Long userId = jwtUtils.getUserIdFromToken(token);
        return articleService.createArticle(userId, dto);
    }

    @Operation(summary = "更新文章", description = "需要登录")
    @SecurityRequirement(name = "Bearer Token")
    @PutMapping("/{id}")
    public Result update(@Parameter(description = "文章ID") @PathVariable Long id,
                         @Valid @RequestBody ArticleDto dto) {
        return articleService.updateArticle(id, dto);
    }

    @Operation(summary = "删除文章", description = "需要登录")
    @SecurityRequirement(name = "Bearer Token")
    @DeleteMapping("/{id}")
    public Result delete(@Parameter(description = "文章ID") @PathVariable Long id) {
        return articleService.deleteArticle(id);
    }
}
