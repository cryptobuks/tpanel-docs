---
sidebar_position: 16
title: set_site_stop
description: 启用或停用反向代理站点
---

# set_site_stop

启用（运行中）或停用（已停止）反向代理站点。

- **路由**：`POST /mod/proxy/com/set_site_stop/stype`
- **action**：`set_site_stop`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |
| site_id | 是 | int | 站点 ID |
| site_status/d | 是 | int | 0 停用，1 启用 |

## 示例

### 请求（停用）
```bash
curl -X POST ".../mod/proxy/com/set_site_stop/stype" \
  -d "site_name=example.com&site_id=24&site_status=0"
```

### 请求（启用）
```bash
curl -X POST ".../mod/proxy/com/set_site_stop/stype" \
  -d "site_name=example.com&site_id=24&site_status=1"
```

### 响应
```json
{"code": 0, "status": true, "msg": "设置成功！"}
```
