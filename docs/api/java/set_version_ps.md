---
sidebar_position: 42
title: set_version_ps
description: 修改 Java 项目版本备份的备注
---

# set_version_ps

修改指定版本备份的备注信息。

- **路由**：`GET /mod/java/project/set_version_ps/stype`
- **方法**：GET

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| sitename | 是 | String | 项目名称（注意是 `sitename`） |
| version | 是 | String | 版本号，如 `v1.0` |
| ps | 否 | String | 新的备注内容 |

## 示例

```json
{"status": true, "msg": "设置成功"}
```
