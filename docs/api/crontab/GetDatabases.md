---
sidebar_position: 12
title: GetDatabases
description: 获取可用于备份任务的数据库列表
---

# GetDatabases

获取面板中所有数据库及其表结构信息，用于配置数据库备份任务。

- **路由**：`POST /crontab`
- **action**：`GetDatabases`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array\<Object\> | 数据库列表，每项含 `name`、`ps`、`table_list` |

## 示例

```json
[{"name": "bt_api_test_new", "ps": "API临时测试库", "table_list": [{"tb_name": "所有", "value": ""}]}]
```
