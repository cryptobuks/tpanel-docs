---
sidebar_position: 8
title: set_ftp_logs
description: 控制 FTP 日志记录的启停
---

# set_ftp_logs

控制 FTP 操作日志的记录状态。

- **路由**：`POST /ftp`
- **action**：`set_ftp_logs`

## 输入参数

| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| action | 是 | String | 固定值 `set_ftp_logs` |
| exec_name | 是 | String | `getlog` 查询状态 / 其他值切换状态 |

## 输出参数

| 参数名称 | 类型 | 描述 |
|----------|------|------|
| - | String | `stop` 已停止 / 其他值表示已开启 |

## 示例

```
stop
```
