---
sidebar_position: 19
title: get_bt_sync_status
description: 获取文件同步工具的安装和配置状态
---

# get_bt_sync_status

检查服务器上文件同步工具（rsync/lsyncd）的安装和配置状态。

- **路由**：`POST /files`
- **action**：`get_bt_sync_status`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_bt_sync_status` |

无其他参数。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| have_sync | Boolean | 是否有同步任务 |
| data | Array | 同步任务数据列表 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_bt_sync_status
```

### 响应

```json
{"have_sync": false, "data": []}
```
