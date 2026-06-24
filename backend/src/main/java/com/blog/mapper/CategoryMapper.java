package com.blog.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.blog.entity.Category;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface CategoryMapper extends BaseMapper<Category> {

//    LEFT JOIN：确保即使类别没有文章（计数为 0）也会被包含。
//
//    AND a.status = 1：连接条件的一部分，确保只统计状态为 1 的文章，并确保左连接在计数时保持正确（将条件放在 ON 子句中至关重要，否则会变成 INNER JOIN 或过滤掉空计数）。
//
//    COUNT(a.id)：计算文章 ID 的数量（由于 LEFT JOIN，null 值计为 0）。
//
//    GROUP BY c.id：按类别聚合。
//
//    ORDER BY c.create_time DESC：按创建时间倒序排列（最新的在前）。

    @Select("SELECT c.*, COUNT(a.id) AS article_count " +
            "FROM category c LEFT JOIN article a ON c.id = a.category_id AND a.status = 1 " +
            "GROUP BY c.id ORDER BY c.create_time DESC")
    List<Category> selectAllWithArticleCount();
}
