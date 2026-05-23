---
sidebar_position: 43
title: remove_version
description: 删除 Java 项目的版本备份
---

# remove_version

删除指定版本备份。

- **路由**：`GET /mod/java/project/remove_version/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| sitename | 是 | String | 项目名称（注意是 `sitename`） |
| version | 是 | String | 要删除的版本号，如 `v1.0` |

## 示例

```json
{"status": true, "msg": "删除成功"}
```

## 相关接口

- [get_version_list](./get_version_list.md) — 版本列表
- [now_file_backup](./now_file_backup.md) — 创建版本备份
