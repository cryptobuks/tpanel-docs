---
sidebar_position: 54
title: set_404_config
description: 设置网站的 404 错误页面开关
---

# set_404_config

为指定网站开启或关闭自定义 404 错误页面。

- **路由**：`POST /site`
- **action**：`set_404_config`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_404_config` |
| siteName | 是 | String | 网站域名 |
| status | 是 | String | `"1"` 开启，`"0"` 关闭 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 修改成功 |
| msg | String | `修改成功！` |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_404_config&siteName=testapi.bt.local&status=1
```

### 响应

```json
{"status": true, "msg": "修改成功！"}
```

## 相关接口

- [get_404_config](./get_404_config.md) — 查询 404 配置
