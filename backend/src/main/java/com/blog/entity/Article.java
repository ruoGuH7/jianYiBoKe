package com.blog.entity;

import com.baomidou.mybatisplus.annotation.*;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
@TableName("article")
@Schema(description = "文章实体")
public class Article {
    @TableId(type = IdType.AUTO)
    @Schema(description = "文章ID")
    private Long id;
    @Schema(description = "文章标题")
    private String title;
    @Schema(description = "文章内容")
    private String content;
    @Schema(description = "文章摘要")
    private String summary;
    @Schema(description = "封面图片URL")
    private String coverImage;
    @Schema(description = "分类ID")
    private Long categoryId;
    @Schema(description = "作者用户ID")
    private Long userId;
    @Schema(description = "状态：1-已发布 0-草稿")
    private Integer status;
    @Schema(description = "浏览量")
    private Integer viewCount;
    @TableField(fill = FieldFill.INSERT)
    @Schema(description = "创建时间")
    private LocalDateTime createTime;
    @TableField(fill = FieldFill.INSERT_UPDATE)
    @Schema(description = "更新时间")
    private LocalDateTime updateTime;

    @TableField(exist = false)
    @Schema(description = "分类名称")
    private String categoryName;
    @TableField(exist = false)
    @Schema(description = "作者用户名")
    private String username;
    @TableField(exist = false)
    @Schema(description = "作者昵称")
    private String nickname;
    @TableField(exist = false)
    @Schema(description = "评论数")
    private Integer commentCount;
    @TableField(exist = false)
    @Schema(description = "文章标签列表")
    private List<Tag> tags;
}
