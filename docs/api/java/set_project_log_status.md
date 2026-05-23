---
sidebar_position: 18
title: set_project_log_status
description: 设置 Java 项目的日志记录开关
---

# set_project_log_status

开启或关闭 Java 项目的日志记录，重启项目后生效。

- **路由**：`GET /mod/java/project/set_project_log_status/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| status | 是 | String | `"1"` 开启 / `"0"` 关闭 |

## 示例

```json
{"status": true, "msg": "修改成功, 重启项目后生效"}
```
