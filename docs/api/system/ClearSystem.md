---
sidebar_position: 11
title: ClearSystem
description: 清理系统垃圾文件（临时文件、邮件队列等）
---

# ClearSystem

清理系统垃圾文件和临时数据。

- **路由**：`POST /system`
- **action**：`ClearSystem`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `ClearSystem` |

## 输出参数

返回数组 `[清理文件数量, 清理字节数]`。

## 示例

### 响应

```json
[0, 0]
```
