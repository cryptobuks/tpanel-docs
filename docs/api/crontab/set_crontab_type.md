---
sidebar_position: 35
title: set_crontab_type
description: 将计划任务归入指定分类
---

# set_crontab_type

将选中的计划任务归入指定的分类中。

**前置条件**：需先通过 [add_crontab_type](./add_crontab_type.md) 创建分类。

- **路由**：`POST /crontab`
- **action**：`set_crontab_type`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_crontab_type` |
| id | 是 | Integer | 分类 ID |
| crontab_ids | 是 | String | JSON 数组，任务 ID 列表 `[1,2,3]` |

## 示例

```json
{"status": true, "msg": "设置成功"}
```

## 相关接口

- [add_crontab_type](./add_crontab_type.md) — 创建分类
- [get_crontab_types](./get_crontab_types.md) — 查看分类列表
