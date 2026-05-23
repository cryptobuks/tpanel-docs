---
sidebar_position: 75
title: set_cron_scanin_info
description: 设置网站漏洞扫描定时任务的周期和推送渠道
---

# set_cron_scanin_info

配置漏洞扫描定时任务的执行周期、消息推送渠道和开关状态。

- **路由**：`POST /site`
- **action**：`set_cron_scanin_info`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_cron_scanin_info` |
| status | 是 | String | `"1"` 开启，`"0"` 关闭 |
| day | 是 | String | 扫描周期（天） |
| channel | 否 | String | 消息推送渠道 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 设置成功 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=set_cron_scanin_info&status=1&day=1
```

### 响应

```json
{"status": true, "msg": "设置成功"}
```
