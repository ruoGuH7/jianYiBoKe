package com.blog.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.blog.common.Result;
import com.blog.entity.Category;

public interface CategoryService extends IService<Category> {
    Result getAllCategories();
    Result createCategory(Category category);
    Result updateCategory(Long id, Category category);
    Result deleteCategory(Long id);
}
