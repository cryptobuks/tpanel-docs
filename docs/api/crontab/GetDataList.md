---
sidebar_position: 15
title: GetDataList
description: 按类型获取数据列表（网站/数据库等，用于计划任务配置）
---

# GetDataList

根据类型获取网站或数据库列表，用于计划任务中选择操作对象。

- **路由**：`POST /crontab`
- **action**：`GetDataList`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetDataList` |
| type | 是 | String | `"sites"` 网站 / `"databases"` 数据库 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| data | Array | 数据列表 |
| orderOpt | Array | 排序选项 |

## 示例

```json
{"data": [{"name": "testapi.bt.local", "ps": "API测试备注"}], "orderOpt": []}
```
