package com.blog.service.impl;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.blog.anno.LogOperation;
import com.blog.common.Result;
import com.blog.dto.ArticleDto;
import com.blog.entity.Article;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.blog.entity.Tag;
import com.blog.mapper.ArticleMapper;
import com.blog.mapper.TagMapper;
import com.blog.service.ArticleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
public class ArticleServiceImpl extends ServiceImpl<ArticleMapper, Article> implements ArticleService {

    @Autowired
    private ArticleMapper articleMapper;

    @Autowired
    private TagMapper tagMapper;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @LogOperation
    @Override
    public Result getArticlePage(Integer page, Integer size, Long categoryId, Long tagId, String keyword) {
        Page<Article> pageParam = new Page<>(page, size);
        IPage<Article> result = articleMapper.selectArticlePage(pageParam, categoryId, tagId, keyword);
        result.getRecords().forEach(article -> {
            article.setContent(null);
            article.setTags(tagMapper.selectByArticleId(article.getId()));
        });
        return Result.success(buildPageResult(result));
    }

    @Override
    public Result getAdminArticlePage(Integer page, Integer size, Long categoryId, String keyword) {
        Page<Article> pageParam = new Page<>(page, size);
        IPage<Article> result = articleMapper.selectAdminArticlePage(pageParam, categoryId, keyword);
        result.getRecords().forEach(article -> {
            article.setContent(null);
            article.setTags(tagMapper.selectByArticleId(article.getId()));
        });
        return Result.success(buildPageResult(result));
    }

    @Override
    public Result getArticleDetail(Long id) {
        Article article = articleMapper.selectArticleDetail(id);
        if (article == null) {
            return Result.error("文章不存在");
        }
        article.setTags(tagMapper.selectByArticleId(id));
        article.setViewCount(article.getViewCount() + 1);
        updateById(article);
        return Result.success(article);
    }

    @Override
    @Transactional
    public Result createArticle(Long userId, ArticleDto dto) {
        Article article = new Article();
        article.setTitle(dto.getTitle());
        article.setContent(dto.getContent());
        article.setSummary(dto.getSummary());
        article.setCoverImage(dto.getCoverImage());
        article.setCategoryId(dto.getCategoryId());
        article.setUserId(userId);
        article.setStatus(dto.getStatus() != null ? dto.getStatus() : 1);
        article.setViewCount(0);
        save(article);
        if (dto.getTagIds() != null && !dto.getTagIds().isEmpty()) {
            insertArticleTags(article.getId(), dto.getTagIds());
        }
        return Result.success("创建成功", article);
    }

    @Override
    @Transactional
    public Result updateArticle(Long id, ArticleDto dto) {
        Article article = getById(id);
        if (article == null) {
            return Result.error("文章不存在");
        }
        article.setTitle(dto.getTitle());
        article.setContent(dto.getContent());
        article.setSummary(dto.getSummary());
        // 只在封面图有值时更新，避免空值覆盖已有图片
        if (dto.getCoverImage() != null && !dto.getCoverImage().isBlank()) {
            article.setCoverImage(dto.getCoverImage());
        }
        article.setCategoryId(dto.getCategoryId());
        article.setStatus(dto.getStatus());
        updateById(article);
        deleteArticleTags(id);
        if (dto.getTagIds() != null && !dto.getTagIds().isEmpty()) {
            insertArticleTags(id, dto.getTagIds());
        }
        return Result.success("更新成功", article);
    }

    @Override
    @Transactional
    public Result deleteArticle(Long id) {
        Article article = getById(id);
        if (article == null) {
            return Result.error("文章不存在");
        }
        deleteArticleTags(id);
        removeById(id);
        return Result.success("删除成功");
    }

    private void insertArticleTags(Long articleId, java.util.List<Long> tagIds) {
        for (Long tagId : tagIds) {
            jdbcTemplate.update(
                "INSERT INTO article_tag (article_id, tag_id) VALUES (?, ?)",
                articleId, tagId
            );
        }
    }

    private void deleteArticleTags(Long articleId) {
        jdbcTemplate.update("DELETE FROM article_tag WHERE article_id = ?", articleId);
    }

    private Map<String, Object> buildPageResult(IPage<Article> page) {
        Map<String, Object> result = new HashMap<>();
        result.put("rows", page.getRecords());
        result.put("total", page.getTotal());
        result.put("page", page.getCurrent());
        result.put("size", page.getSize());
        return result;
    }
}
