---
sidebar_position: 33
title: GetDirBinding
description: 获取网站子目录绑定列表
---

# GetDirBinding

获取指定网站的子目录（二级域名）绑定列表。

- **路由**：`POST /site`
- **action**：`GetDirBinding`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetDirBinding` |
| id | 是 | Integer | 网站 ID |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| run_path | String | 运行目录路径 |
| dirs | Array | 可选子目录列表 |
| binding | Array | 已绑定的子目录列表 |

## 示例

```json
{"run_path": "/", "dirs": [], "binding": []}
```
