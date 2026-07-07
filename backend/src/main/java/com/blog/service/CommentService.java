package com.blog.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.blog.common.Result;
import com.blog.entity.Comment;

public interface CommentService extends IService<Comment> {
    Result getCommentsByArticleId(Long articleId);
    Result addComment(Long userId, Comment comment);
    Result getTotalCount();
}
