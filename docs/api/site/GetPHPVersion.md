---
sidebar_position: 1
title: GetPHPVersion
description: 获取面板已安装的 PHP 版本列表
---

# GetPHPVersion

获取面板上已安装的所有 PHP 版本及运行状态。

- **路由**：`POST /site`
- **action**：`GetPHPVersion`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `GetPHPVersion` |

## 输出参数

返回数组，每项：

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| version | String | 版本号，`00` 表示纯静态 |
| name | String | 显示名称，如 `PHP-85`、`纯静态` |
| status | Boolean | 是否正在运行 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

request_time=1700000000&request_token=xxx&action=GetPHPVersion
```

### 响应

```json
[
    {"version": "00", "name": "纯静态", "status": true},
    {"version": "85", "name": "PHP-85", "status": true}
]
```
