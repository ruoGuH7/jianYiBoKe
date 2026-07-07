package com.blog.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.blog.common.Result;
import com.blog.entity.Comment;
import com.blog.mapper.CommentMapper;
import com.blog.service.CommentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommentServiceImpl extends ServiceImpl<CommentMapper, Comment> implements CommentService {

    @Autowired
    private CommentMapper commentMapper;

    @Override
    public Result getCommentsByArticleId(Long articleId) {
        List<Comment> comments = commentMapper.selectByArticleId(articleId);
        return Result.success(comments);
    }

    @Override
    public Result addComment(Long userId, Comment comment) {
        comment.setUserId(userId);
        save(comment);
        return Result.success("评论成功", comment);
    }

    @Override
    public Result getTotalCount() {
        long count = count();
        return Result.success(count);
    }
}
