---
sidebar_position: 17
title: Close_Recycle_bin
description: 清空回收站，永久删除所有回收站中的文件
---

# Close_Recycle_bin

清空所有回收站目录，永久删除已放入回收站的文件。

- **路由**：`POST /files`
- **action**：`Close_Recycle_bin`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `Close_Recycle_bin` |

无其他参数。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 清空成功 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=Close_Recycle_bin
```

### 响应

```json
{"status": true, "msg": "已清空回收站!"}
```
