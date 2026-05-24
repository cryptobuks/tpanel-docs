---
sidebar_position: 6
title: get_global_conf
description: 获取反向代理站点的全局配置信息
---

# get_global_conf

获取指定站点的完整 JSON 配置，包括域名、SSL、缓存、Gzip、WebSocket 等全局设置。

- **路由**：`POST /mod/proxy/com/get_global_conf/stype`
- **action**：`get_global_conf`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |

## 输出参数
| 参数名称 | 类型 | 描述 |
|----------|------|------|
| data | object | 完整配置对象，包含 domain_list, ssl_info, proxy_cache, gzip, websocket, basic_auth, ip_limit, sub_filter, proxy_log, remark 等 |

## 示例

### 响应
```json
{
  "status": true,
  "data": {
    "domain_list": ["example.com:80"],
    "ssl_info": {"ssl_status": false},
    "gzip": {"gzip_status": false},
    "websocket": {"websocket_status": true},
    "proxy_log": {"log_type": "default"}
  }
}
```
