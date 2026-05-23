---
sidebar_position: 3
title: DeleteDir
description: 删除文件或目录（移到回收站）
---

# DeleteDir

将指定文件或目录移入面板回收站，不直接永久删除。

- **路由**：`POST /files`
- **action**：`DeleteDir`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `DeleteDir` |
| path | 是 | String | 要删除的文件或目录的绝对路径 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 删除成功 |
| msg | String | `删除目录成功!` |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=DeleteDir&path=/tmp/bt_doc_test_dir
```

### 响应

```json
{"status": true, "msg": "删除目录成功!"}
```
