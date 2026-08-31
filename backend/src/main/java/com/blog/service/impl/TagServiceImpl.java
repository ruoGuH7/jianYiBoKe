package com.blog.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.blog.common.Result;
import com.blog.entity.Tag;
import com.blog.mapper.TagMapper;
import com.blog.service.TagService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TagServiceImpl extends ServiceImpl<TagMapper, Tag> implements TagService {

    @Autowired
    private TagMapper tagMapper;

    @Override
    public Result getAllTags() {
        List<Tag> tags = tagMapper.selectAllWithArticleCount();
        return Result.success(tags);
    }

    @Override
    public Result createTag(Tag tag) {
//        LambdaQueryWrapper<Tag> wrapper = new LambdaQueryWrapper<>();
//        wrapper.eq(Tag::getName, tag.getName());
//        if (count(wrapper) > 0) {
//            return Result.error("标签名称已存在");
//        }
        Tag existTag = lambdaQuery()
                .eq(Tag::getName, tag.getName())
                .one();
        if (existTag != null) {
            return Result.error("标签名称已存在");
        }
        save(tag);
        return Result.success("创建成功", tag);
    }

    @Override
    public Result updateTag(Long id, Tag tag) {
        Tag existing = getById(id);
        if (existing == null) {
            return Result.error("标签不存在");
        }
        LambdaQueryWrapper<Tag> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Tag::getName, tag.getName()).ne(Tag::getId, id);
        if (count(wrapper) > 0) {
            return Result.error("标签名称已存在");
        }
        tag.setId(id);
        updateById(tag);
        return Result.success("更新成功", tag);
    }

    @Override
    public Result deleteTag(Long id) {
        if (removeById(id)) {
            return Result.success("删除成功");
        }
        return Result.error("删除失败");
    }
}
