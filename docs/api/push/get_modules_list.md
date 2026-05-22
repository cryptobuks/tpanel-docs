---
sidebar_position: 1
title: get_modules_list
description: 获取消息推送模块列表（邮件、钉钉、飞书、微信等）
---

# get_modules_list

获取可用的消息推送模块列表。

- **路由**：`POST /push`
- **action**：`get_modules_list`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `get_modules_list` |

## 输出参数

返回各推送模块配置，key 为模块名。

| 模块名 | 说明 |
|--------|------|
| panel_push | 面板基础提醒 |
| mail | 邮箱推送 |
| dingding | 钉钉 |
| feishu | 飞书 |
| weixin | 微信 |
| sms | 短信 |

## 示例

```json
{
    "panel_push": {"name": "panel_push", "title": "面板基础提醒", "version": "1.2"},
    "mail": {"name": "mail", "title": "邮箱", "setup": true}
}
```
