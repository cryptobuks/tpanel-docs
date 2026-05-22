---
sidebar_position: 12
title: ReWeb
description: 重启面板服务
---

# ReWeb

重启宝塔面板服务。

:::caution 注意
调用后面板服务会短暂中断（约 2~5 秒），API 请求将不可用。
:::

- **路由**：`POST /system`
- **action**：`ReWeb`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `ReWeb` |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | Boolean | `true` 表示重启指令已发出 |
| msg | String | 提示信息 |

## 示例

### 响应

```json
{"status": true, "msg": "面板已重启"}
```
