---
sidebar_position: 68
title: site_rname
description: 修改网站的备注名称（别名）
---

# site_rname

修改网站的备注名称/别名。

- **路由**：`POST /site`
- **action**：`site_rname`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `site_rname` |
| id | 是 | Integer | 网站 ID |
| rname | 是 | String | 新的备注名称 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 修改成功 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=site_rname&id=1&rname=我的网站
```

### 响应

```json
{"status": true, "msg": "网站【testapi.bt.local】改名为：【我的网站】"}
```
