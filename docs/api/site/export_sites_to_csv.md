---
sidebar_position: 83
title: export_sites_to_csv
description: 将网站列表导出为 CSV 文件
---

# export_sites_to_csv

将指定网站的信息导出为 CSV 文件。

- **路由**：`POST /site`
- **action**：`export_sites_to_csv`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `export_sites_to_csv` |
| sites_id | 是 | String | 网站 ID，多个用逗号分隔 |
| csv_file_name | 是 | String | 导出的 CSV 文件名 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 导出成功 |
| msg | String | `数据已成功导出到 xxx.csv` |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=export_sites_to_csv&sites_id=1&csv_file_name=test.csv
```

### 响应

```json
{"status": true, "msg": "数据已成功导出到 test.csv"}
```
