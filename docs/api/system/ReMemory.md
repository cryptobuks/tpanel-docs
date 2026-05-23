---
sidebar_position: 18
title: ReMemory
description: 释放系统内存缓存
---

# ReMemory

执行内存释放操作（sync + drop caches），释放后返回当前内存状态。

- **路由**：`POST /system`
- **action**：`ReMemory`

:::caution
操作可能耗时较长，建议设置较长的 HTTP 超时（>15s）。
:::

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| memTotal | Integer | 总内存（MB） |
| memFree | Integer | 空闲内存（MB） |
| memRealUsed | Integer | 实际使用内存（MB） |
| memNewTotalList | Array | 总内存 `["3.8", "GB"]` |
| memNewRealUsedList | Array | 实际使用内存 `["402.0", "MB"]` |

## 示例

```json
{"memTotal": 3901, "memFree": 3295, "memRealUsed": 402, "memNewTotalList": ["3.8", "GB"], "memNewRealUsedList": ["402.0", "MB"]}
```
