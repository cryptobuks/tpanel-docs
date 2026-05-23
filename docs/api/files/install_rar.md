---
sidebar_position: 10
title: install_rar
description: 安装或检查 RAR 压缩/解压支持
---

# install_rar

检查并安装 RAR 格式支持工具（rar/unrar）。若已安装则直接返回 `True`，否则自动安装。

- **路由**：`POST /files`
- **action**：`install_rar`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `install_rar` |

无其他参数。

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | Boolean | `True` 表示 RAR 支持就绪 |

## 示例

### 请求

```
POST /files HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=install_rar
```

### 响应

```
true
```
