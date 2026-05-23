---
sidebar_position: 39
title: check_env_for_project
description: 检查 jar 文件的环境变量和配置
---

# check_env_for_project

检查指定 jar 包的 Spring Boot 配置，检测潜在的环境问题。

- **路由**：`GET /mod/java/project/check_env_for_project/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_jar | 是 | String | jar 文件路径 |
| project_cmd | 否 | String | 启动命令 |
| env_list | 否 | Array | 环境变量列表 |
| env_file | 否 | String | 环境变量文件路径 |

## 示例

```json
{"status": true, "msg": "未检测到配置问题", "data": []}
```
