package com.blog.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.blog.entity.Article;
import io.swagger.v3.oas.annotations.Operation;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface ArticleMapper extends BaseMapper<Article> {

    @Operation(summary = "创建文章", description = "登录用户创建新的博客文章")
    @Select("<script>" +
            "SELECT a.*, c.name AS category_name, u.username, u.nickname, " +
            "(SELECT COUNT(*) FROM comment WHERE article_id = a.id) AS comment_count " +
            "FROM article a " +
            "LEFT JOIN category c ON a.category_id = c.id " +
            "LEFT JOIN user u ON a.user_id = u.id " +
            "<where>" +
            "  AND a.status = 1 " +
            "  <if test='categoryId != null'> AND a.category_id = #{categoryId} </if>" +
            "  <if test='tagId != null'> AND a.id IN (SELECT article_id FROM article_tag WHERE tag_id = #{tagId}) </if>" +
            "  <if test='keyword != null and keyword != \"\"'> AND (a.title LIKE CONCAT('%', #{keyword}, '%') OR a.summary LIKE CONCAT('%', #{keyword}, '%')) </if>" +
            "</where>" +
            "ORDER BY a.create_time DESC" +
            "</script>")
    IPage<Article> selectArticlePage(Page<Article> page,
                                      @Param("categoryId") Long categoryId,
                                      @Param("tagId") Long tagId,
                                      @Param("keyword") String keyword);

    @Operation(summary = "创建文章", description = "登录用户创建新的博客文章")
    @Select("<script>" +
            "SELECT a.*, c.name AS category_name, u.username, u.nickname, " +
            "(SELECT COUNT(*) FROM comment WHERE article_id = a.id) AS comment_count " +
            "FROM article a " +
            "LEFT JOIN category c ON a.category_id = c.id " +
            "LEFT JOIN user u ON a.user_id = u.id " +
            "<where>" +
            "  <if test='categoryId != null'> AND a.category_id = #{categoryId} </if>" +
            "  <if test='keyword != null and keyword != \"\"'> AND (a.title LIKE CONCAT('%', #{keyword}, '%') OR a.summary LIKE CONCAT('%', #{keyword}, '%')) </if>" +
            "</where>" +
            "ORDER BY a.create_time DESC" +
            "</script>")
    IPage<Article> selectAdminArticlePage(Page<Article> page,
                                           @Param("categoryId") Long categoryId,
                                           @Param("keyword") String keyword);

    @Operation(summary = "创建文章", description = "登录用户创建新的博客文章")
    @Select("SELECT a.*, c.name AS category_name, u.username, u.nickname, " +
            "(SELECT COUNT(*) FROM comment WHERE article_id = a.id) AS comment_count " +
            "FROM article a " +
            "LEFT JOIN category c ON a.category_id = c.id " +
            "LEFT JOIN user u ON a.user_id = u.id " +
            "WHERE a.id = #{id}")
    Article selectArticleDetail(@Param("id") Long id);
}
