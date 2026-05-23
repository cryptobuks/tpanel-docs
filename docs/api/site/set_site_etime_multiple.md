---
sidebar_position: 69
title: set_site_etime_multiple
description: 批量设置网站到期时间
---

# set_site_etime_multiple

批量为多个网站设置到期时间。

- **路由**：`POST /site`
- **action**：`set_site_etime_multiple`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_site_etime_multiple` |
| sites_id | 是 | String | 网站 ID，多个用逗号分隔，如 `"1,2,3"` |
| edate | 是 | String | 到期日期，格式 `YYYY-MM-DD` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 操作完成 |
| success | Array | 设置成功的网站域名列表 |
| error | Object | 设置失败的网站及原因 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_site_etime_multiple&sites_id=1&edate=2026-12-31
```

### 响应

```json
{"status": true, "success": ["testapi.bt.local"], "error": {}}
```
