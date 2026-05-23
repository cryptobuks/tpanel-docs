---
sidebar_position: 45
title: get_cron_scanin_info
description: 获取网站漏洞扫描定时任务的配置
---

# get_cron_scanin_info

获取漏洞扫描定时任务的当前配置，包括扫描周期、推送渠道和开关状态。

- **路由**：`POST /site`
- **action**：`get_cron_scanin_info`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_cron_scanin_info` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| cycle | Integer | 扫描周期（天） |
| channel | String | 消息推送渠道 |
| status | Integer | `1` 开启，`0` 关闭 |

## 示例

### 请求

```
POST /site HTTP/1.1
Host: 192.168.168.213:8888
Content-Type: application/x-www-form-urlencoded

action=get_cron_scanin_info
```

### 响应

```json
{"cycle": 1, "channel": "", "status": 0}
```
