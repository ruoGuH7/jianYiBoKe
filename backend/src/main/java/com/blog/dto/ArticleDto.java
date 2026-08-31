package com.blog.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.List;

@Data
@Schema(description = "文章创建/更新请求参数")
public class ArticleDto {
    @NotBlank(message = "标题不能为空")
    @Schema(description = "文章标题", requiredMode = Schema.RequiredMode.REQUIRED)
    private String title;
    @NotBlank(message = "内容不能为空")
    @Schema(description = "文章内容", requiredMode = Schema.RequiredMode.REQUIRED)
    private String content;
    @Schema(description = "文章摘要")
    private String summary;
    @Schema(description = "封面图片URL")
    private String coverImage;
    @Schema(description = "分类ID")
    private Long categoryId;
    @Schema(description = "状态：1-已发布 0-草稿")
    private Integer status;
    @Schema(description = "标签ID列表")
    private List<Long> tagIds;
}
