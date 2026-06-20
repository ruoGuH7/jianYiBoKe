package com.blog.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.blog.entity.Tag;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface TagMapper extends BaseMapper<Tag> {

    @Select("SELECT t.*, COUNT(at.article_id) AS article_count " +
            "FROM tag t LEFT JOIN article_tag at ON t.id = at.tag_id " +
            "GROUP BY t.id ORDER BY t.create_time DESC")
    List<Tag> selectAllWithArticleCount();

    @Select("SELECT t.* FROM tag t " +
            "INNER JOIN article_tag at ON t.id = at.tag_id " +
            "WHERE at.article_id = #{articleId}")
    List<Tag> selectByArticleId(Long articleId);
}
