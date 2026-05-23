---
sidebar_position: 13
title: get_composer_version
description: 获取服务器上 Composer 的版本号
---

# get_composer_version

获取当前服务器已安装的 Composer 版本号。

- **路由**：`POST /files`
- **action**：`get_composer_version`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_composer_version` |

无其他参数。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | String | Composer 版本号，如 `2.9.8` |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_composer_version
```

### 响应

```
2.9.8
```
