---
sidebar_position: 19
title: set_rname
description: 设置磁盘分区的备注名称
---

# set_rname

为指定路径的磁盘分区设置自定义备注名称。

- **路由**：`POST /system`
- **action**：`set_rname`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_rname` |
| path | 是 | String | 磁盘挂载路径，如 `/`、`/www` |
| name | 是 | String | 备注名称 |

## 示例

```json
{"status": true, "msg": "设置成功！"}
```
