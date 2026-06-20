package com.blog.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.blog.common.Result;
import com.blog.entity.Tag;

public interface TagService extends IService<Tag> {
    Result getAllTags();
    Result createTag(Tag tag);
    Result updateTag(Long id, Tag tag);
    Result deleteTag(Long id);
}
