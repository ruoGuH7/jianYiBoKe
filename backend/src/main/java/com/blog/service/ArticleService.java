package com.blog.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.blog.common.Result;
import com.blog.dto.ArticleDto;
import com.blog.entity.Article;

public interface ArticleService extends IService<Article> {
    Result getArticlePage(Integer page, Integer size, Long categoryId, Long tagId, String keyword);
    Result getAdminArticlePage(Integer page, Integer size, Long categoryId, String keyword);
    Result getArticleDetail(Long id);
    Result createArticle(Long userId, ArticleDto dto);
    Result updateArticle(Long id, ArticleDto dto);
    Result deleteArticle(Long id);
}
