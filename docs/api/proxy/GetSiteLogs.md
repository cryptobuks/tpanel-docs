---
sidebar_position: 14
title: GetSiteLogs
description: 获取反向代理站点日志
---

# GetSiteLogs

获取反向代理站点的访问日志文件和大小。

- **路由**：`POST /mod/proxy/com/GetSiteLogs/stype`
- **action**：`GetSiteLogs`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |

## 输出参数
| 参数名称 | 类型 | 描述 |
|----------|------|------|
| data.size | string | 日志文件大小（如 `0.00 b`） |
| data.msg | string | 状态信息 |

## 示例

### 请求
```bash
curl -X POST ".../mod/proxy/com/GetSiteLogs/stype" \
  -d "site_name=example.com"
```

### 响应（无日志时）
```json
{
  "code": 0,
  "status": true,
  "msg": "OK",
  "data": {"msg": "", "size": "0.00 b"}
}
```
