---
sidebar_position: 18
title: Get_Recycle_bin
description: 获取回收站中的文件列表
---

# Get_Recycle_bin

查看面板回收站中的文件和目录列表，支持分页。

- **路由**：`POST /files`
- **action**：`Get_Recycle_bin`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `Get_Recycle_bin` |
| p | 否 | Integer | 页码，默认 `1` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| list | Array | 回收站文件列表 |
| status | Boolean | 文件回收站开关状态 |
| status_db | Boolean | 数据库回收站开关状态 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=Get_Recycle_bin&p=1
```

### 响应

```json
{"list": [], "status": true, "status_db": false}
```
