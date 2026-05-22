---
sidebar_position: 8
title: get_404_config
description: 获取网站自定义 404 页面配置
---

# get_404_config / set_404_config

获取或设置网站的自定义 404 页面状态。

- **路由**：`POST /site`
- **action**：`get_404_config` 或 `set_404_config`

## get_404_config

### 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `get_404_config` |
| siteName | 是 | String | 网站域名 |

### 响应

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | 请求结果，`true` 表示成功 |
| msg | String | 提示信息 |

```json
{"status": "1"}
```

`"1"` = 已开启，`"0"` = 已关闭。

## set_404_config

### 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | `set_404_config` |
| siteName | 是 | String | 网站域名 |
| status | 是 | String | `"1"` 开启，`"0"` 关闭 |

### 响应

```json
{"status": true, "msg": "修改成功！"}
```
