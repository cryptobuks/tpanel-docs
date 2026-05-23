---
sidebar_position: 29
title: now_file_backup
description: 为 Java 项目创建版本备份
---

# now_file_backup

为指定 Java 项目的当前文件创建版本备份。

- **路由**：`GET /mod/java/project/now_file_backup/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| sitename | 是 | String | 项目名称（注意参数名是 `sitename`） |
| version | 是 | String | 备份版本号 |
| ps | 否 | String | 备注 |

## 示例

```json
{"status": true, "msg": "添加成功"}
```
