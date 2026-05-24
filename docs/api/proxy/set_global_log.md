---
sidebar_position: 12
title: set_global_log
description: 设置反向代理站点日志配置
---

# set_global_log

设置反向代理站点的全局日志类型。

- **路由**：`POST /mod/proxy/com/set_global_log/stype`
- **action**：`set_global_log`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |
| log_type | 是 | string | 日志类型：`default`（默认路径）, `file`（自定义路径）, `rsyslog`, `off`（关闭） |
| log_path | 条件 | string | `log_type=file` 或 `rsyslog` 时必填，日志文件路径或 rsyslog 主机 |

## 示例

### 请求（关闭日志）
```bash
curl -X POST ".../mod/proxy/com/set_global_log/stype" \
  -d "site_name=example.com&log_type=off"
```

### 请求（自定义文件路径）
```bash
curl -X POST ".../mod/proxy/com/set_global_log/stype" \
  -d "site_name=example.com&log_type=file&log_path=/var/log/nginx"
```

### 响应
```json
{"code": 0, "status": true, "msg": "设置成功！"}
```
