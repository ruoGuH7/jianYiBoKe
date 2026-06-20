package com.blog.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.blog.common.Result;
import com.blog.entity.Category;
import com.blog.mapper.CategoryMapper;
import com.blog.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryServiceImpl extends ServiceImpl<CategoryMapper, Category> implements CategoryService {

    @Autowired
    private CategoryMapper categoryMapper;

    @Override
    public Result getAllCategories() {
        List<Category> categories = categoryMapper.selectAllWithArticleCount();
        return Result.success(categories);
    }

    @Override
    public Result createCategory(Category category) {
        LambdaQueryWrapper<Category> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Category::getName, category.getName());
        if (count(wrapper) > 0) {
            return Result.error("分类名称已存在");
        }
        save(category);
        return Result.success("创建成功", category);
    }

    @Override
    public Result updateCategory(Long id, Category category) {
        Category existing = getById(id);
        if (existing == null) {
            return Result.error("分类不存在");
        }
        LambdaQueryWrapper<Category> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Category::getName, category.getName()).ne(Category::getId, id);
        if (count(wrapper) > 0) {
            return Result.error("分类名称已存在");
        }
        category.setId(id);
        updateById(category);
        return Result.success("更新成功", category);
    }

    @Override
    public Result deleteCategory(Long id) {
        if (removeById(id)) {
            return Result.success("删除成功");
        }
        return Result.error("删除失败");
    }
}
