---
sidebar_position: 15
title: get_videos
description: 获取目录下的视频文件列表
---

# get_videos

列出指定路径下的视频文件。

- **路由**：`POST /files`
- **action**：`get_videos`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_videos` |
| path | 是 | String | 目录路径 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Array | 视频文件名列表，无视频时为空数组 `[]` |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_videos&path=/www/wwwroot
```

### 响应

```json
[]
```
