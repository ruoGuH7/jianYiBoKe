package com.blog.controller;

import com.blog.common.Result;
import com.blog.entity.Category;
import com.blog.service.CategoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@Tag(name = "分类管理", description = "博客分类相关接口")
@RestController
@RequestMapping("/categories")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @Operation(summary = "查询全部分类", description = "公开访问")
    @GetMapping
    public Result list() {
        return categoryService.getAllCategories();
    }

    @Operation(summary = "创建分类", description = "需要登录")
    @SecurityRequirement(name = "Bearer Token")
    @PostMapping
    public Result create(@RequestBody Category category) {
        return categoryService.createCategory(category);
    }

    @Operation(summary = "更新分类", description = "需要登录")
    @SecurityRequirement(name = "Bearer Token")
    @PutMapping("/{id}")
    public Result update(@Parameter(description = "分类ID") @PathVariable Long id,
                         @RequestBody Category category) {
        return categoryService.updateCategory(id, category);
    }

    @Operation(summary = "删除分类", description = "需要登录")
    @SecurityRequirement(name = "Bearer Token")
    @DeleteMapping("/{id}")
    public Result delete(@Parameter(description = "分类ID") @PathVariable Long id) {
        return categoryService.deleteCategory(id);
    }
}
