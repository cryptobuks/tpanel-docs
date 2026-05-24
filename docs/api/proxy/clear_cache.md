---
sidebar_position: 15
title: clear_cache
description: 清除反向代理站点缓存
---

# clear_cache

清除指定反向代理站点的代理缓存目录中的文件。

- **路由**：`POST /mod/proxy/com/clear_cache/stype`
- **action**：`clear_cache`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |

## 示例

### 请求
```bash
curl -X POST ".../mod/proxy/com/clear_cache/stype" \
  -d "site_name=example.com"
```

### 响应
```json
{"code": 0, "status": true, "msg": "清理成功！"}
```
