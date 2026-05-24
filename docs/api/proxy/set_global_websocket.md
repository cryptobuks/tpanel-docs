---
sidebar_position: 11
title: set_global_websocket
description: 设置反向代理站点 WebSocket 支持
---

# set_global_websocket

开启或关闭反向代理站点的 WebSocket 协议支持。

- **路由**：`POST /mod/proxy/com/set_global_websocket/stype`
- **action**：`set_global_websocket`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |
| websocket_status/d | 是 | int | 1 开启，0 关闭 |

## 示例

### 请求
```bash
curl -X POST ".../mod/proxy/com/set_global_websocket/stype" \
  -d "site_name=example.com&websocket_status=1"
```

### 响应
```json
{"code": 0, "status": true, "msg": "设置成功！"}
```
