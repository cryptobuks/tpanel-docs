---
sidebar_position: 23
title: Recycle_bin
description: 开关回收站功能
---

# Recycle_bin

切换文件回收站功能的开启/关闭状态。若回收站关闭，删除的文件将被直接永久删除。

- **路由**：`POST /files`
- **action**：`Recycle_bin`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `Recycle_bin` |
| db | 否 | String | 传任意值则操作数据库回收站而非文件回收站 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 操作成功 |
| msg | String | `FILE_ON_RECYCLE_BIN`（已开启）或 `FILE_OFF_RECYCLE_BIN`（已关闭） |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=Recycle_bin
```

### 响应

```json
{"status": true, "msg": "已关闭回收站功能!"}
```
