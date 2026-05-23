---
sidebar_position: 10
title: get_system_user_list
description: 获取系统用户列表（用于以指定用户身份执行任务）
---

# get_system_user_list

获取系统用户列表，用于配置计划任务以指定用户身份运行。

- **路由**：`POST /crontab`
- **action**：`get_system_user_list`

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array\<String\> | 系统用户名列表 |

## 示例

```json
["root", "www", "nobody", "mysql"]
```
