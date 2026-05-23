---
sidebar_position: 41
title: keep_option
description: 更新任务管理（使用新版/使用旧版/停止新版）
---

# keep_option

在进行中的项目更新任务中，切换使用新版 jar、回退旧版或停止新版。

需要先通过 `update_project_by_keep` 启动一个更新任务。

- **路由**：`GET /mod/java/project/keep_option/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| project_name | 是 | String | 项目名称 |
| option | 是 | String | `use_new` 使用新版 / `use_old` 回退旧版 / `stop_new` 停止新版 |

## 示例

```json
{"status": false, "msg": "没有正在进行的更新任务, 无法执行操作"}
```

> 有更新任务时返回 `true`。
