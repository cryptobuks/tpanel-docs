---
sidebar_position: 10
title: set_global_cache
description: 设置反向代理站点全局缓存
---

# set_global_cache

开启或关闭反向代理站点的全局代理缓存（静态资源缓存）。

- **路由**：`POST /mod/proxy/com/set_global_cache/stype`
- **action**：`set_global_cache`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |
| cache_status/d | 是 | int | 1 开启，0 关闭 |
| expires | 否 | string | 过期时间，默认 `1d`（如 `12h`, `30m`） |

## 示例

### 请求
```bash
curl -X POST ".../mod/proxy/com/set_global_cache/stype" \
  -d "site_name=example.com&cache_status=1&expires=1d"
```

### 响应
```json
{"code": 0, "status": true, "msg": "设置成功！"}
```
