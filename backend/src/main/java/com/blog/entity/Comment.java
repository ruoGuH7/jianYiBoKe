package com.blog.entity;

import com.baomidou.mybatisplus.annotation.*;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@TableName("comment")
@Schema(description = "评论实体")
public class Comment {
    @TableId(type = IdType.AUTO)
    @Schema(description = "评论ID")
    private Long id;
    @Schema(description = "所属文章ID")
    private Long articleId;
    @Schema(description = "评论用户ID")
    private Long userId;
    @Schema(description = "评论内容")
    private String content;
    @Schema(description = "父评论ID（回复时使用）")
    private Long parentId;
    @TableField(fill = FieldFill.INSERT)
    @Schema(description = "创建时间")
    private LocalDateTime createTime;

    @TableField(exist = false)
    @Schema(description = "评论人用户名")
    private String username;
    @TableField(exist = false)
    @Schema(description = "评论人昵称")
    private String nickname;
}
