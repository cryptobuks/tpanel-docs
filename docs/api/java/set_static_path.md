---
sidebar_position: 40
title: set_static_path
description: 为 Spring Boot 项目设置静态文件路径
---

# set_static_path

为 Spring Boot 项目配置静态文件目录和默认首页。

- **路由**：`GET /mod/java/project/set_static_path/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| status | 是 | String | `"1"` 启用 / `"0"` 关闭 |
| index | 是 | String | 默认首页文件，如 `index.html` |
| path | 是 | String | 静态文件目录路径 |

## 示例

```json
{"status": true, "msg": "设置成功"}
```
