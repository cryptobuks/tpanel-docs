---
sidebar_position: 11
title: CheckExistsFiles
description: 检查文件是否已存在于目标路径
---

# CheckExistsFiles

检查源文件是否与目标路径下已有文件重名，用于上传/复制前确认。

- **路由**：`POST /files`
- **action**：`CheckExistsFiles`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `CheckExistsFiles` |
| dfile | 是 | String | 目标目录路径 |
| filename | 否 | String | 要检查的单个文件名。不传则检查 session 中勾选的全部文件 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array | 已存在的文件名列表，空数组 `[]` 表示无冲突 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=CheckExistsFiles&dfile=/www/wwwroot&filename=index.html
```

### 响应

```json
[]
```
