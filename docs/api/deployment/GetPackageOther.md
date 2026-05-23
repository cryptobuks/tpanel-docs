---
sidebar_position: 9
title: GetPackageOther
description: 获取自定义添加的软件包详情
---

# GetPackageOther

获取通过 [AddPackage](./AddPackage.md) 自定义添加的软件包详细信息。

- **路由**：`POST /deployment`
- **action**：`GetPackageOther`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetPackageOther` |
| p_name | 是 | String | 软件包英文名称 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Object | 软件包详情（`name`、`title`、`version`、`php` 等），未找到时返回错误 |

## 示例

```json
{"name": "api_test_pkg", "title": "API测试包", "version": "1.0.0", "php": "74"}
```
