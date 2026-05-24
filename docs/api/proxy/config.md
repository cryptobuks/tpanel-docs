---
sidebar_position: 21
title: save_config / get_config
description: 保存和获取反向代理站点的 Nginx 配置
---

# save_config / get_config

获取和保存反向代理站点的 Nginx 配置（http_block / server_block）。

- **路由**：`POST /mod/proxy/com/{action}/stype`

---

## get_config — 获取配置

### 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |

### 输出参数
| 参数名称 | 类型 | 描述 |
|----------|------|------|
| data.site_conf | string | 完整 Nginx 配置文件内容 |
| data.http_block | string | http 块自定义配置 |
| data.server_block | string | server 块自定义配置 |
| data.ssl_conf | string | SSL 配置 |

---

## save_config — 保存配置

### 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |
| conf_type | 是 | string | 配置类型：`http_block` 或 `server_block` |
| body | 是 | string | 配置内容 |

### 响应
```json
{"code": 0, "status": true, "msg": "保存成功！"}
```
