package com.taskflow.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProjectDto {

    private Long id;

    @NotBlank(message = "Project name is required")
    private String name;

    private String description;
    private String ownerName;
    private Long ownerId;
    private int taskCount;
    private LocalDateTime createdAt;
}
