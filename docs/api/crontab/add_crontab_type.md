---
sidebar_position: 34
title: add_crontab_type
description: 创建计划任务分类（用于分组管理）
---

# add_crontab_type

创建自定义的计划任务分类标签。

- **路由**：`POST /crontab`
- **action**：`add_crontab_type`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `add_crontab_type` |
| name | 是 | String | 分类名称 |

## 示例

```json
{"status": true, "msg": "添加成功"}
```

## 相关接口

- [get_crontab_types](./get_crontab_types.md) — 查看分类列表
- [set_crontab_type](./set_crontab_type.md) — 设置任务分类
