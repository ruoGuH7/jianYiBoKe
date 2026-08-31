package com.blog.controller;

import com.blog.common.Result;
import com.blog.entity.Tag;
import com.blog.service.TagService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@io.swagger.v3.oas.annotations.tags.Tag(name = "标签管理", description = "博客标签相关接口")
@RestController
@RequestMapping("/tags")
public class TagController {

    @Autowired
    private TagService tagService;

    @Operation(summary = "查询全部标签", description = "公开访问")
    @GetMapping
    public Result list() {
        return tagService.getAllTags();
    }

    @Operation(summary = "创建标签", description = "需要登录")
    @SecurityRequirement(name = "Bearer Token")
    @PostMapping
    public Result create(@RequestBody Tag tag) {
        return tagService.createTag(tag);
    }

    @Operation(summary = "更新标签", description = "需要登录")
    @SecurityRequirement(name = "Bearer Token")
    @PutMapping("/{id}")
    public Result update(@Parameter(description = "标签ID") @PathVariable Long id,
                         @RequestBody Tag tag) {
        return tagService.updateTag(id, tag);
    }

    @Operation(summary = "删除标签", description = "需要登录")
    @SecurityRequirement(name = "Bearer Token")
    @DeleteMapping("/{id}")
    public Result delete(@Parameter(description = "标签ID") @PathVariable Long id) {
        return tagService.deleteTag(id);
    }
}
