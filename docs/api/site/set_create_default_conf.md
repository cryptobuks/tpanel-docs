---
sidebar_position: 53
title: set_create_default_conf
description: 设置创建网站时的默认配置项
---

# set_create_default_conf

设置新建网站时的全局默认配置，如 404 页面、默认首页等开关。

- **路由**：`POST /site`
- **action**：`set_create_default_conf`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_create_default_conf` |
| page_404 | 否 | String | `"true"` / `"false"`，自动创建 404 页面 |
| page_index | 否 | String | `"true"` / `"false"`，自动创建默认首页 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 修改成功 |
| msg | String | `修改成功` |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_create_default_conf&page_404=true
```

### 响应

```json
{"status": true, "msg": "修改成功"}
```
