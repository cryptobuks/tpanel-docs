---
sidebar_position: 3
title: delete
description: 删除反向代理站点
---

# delete

删除指定反向代理站点，包括 Nginx 配置、日志、数据库记录。

- **路由**：`POST /mod/proxy/com/delete/stype`
- **action**：`delete`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| id | 是 | int | 站点 ID |
| site_name | 是 | string | 站点名称 |
| remove_path/d | 否 | int | 是否同时删除网站目录，1 删除，0 保留（默认） |
| reload/d | 否 | int | 是否重载 Nginx，1 重载（默认），0 不重载 |

## 输出参数
| 参数名称 | 类型 | 描述 |
|----------|------|------|
| status | bool | 操作结果 |
| msg | string | 提示信息 |

## 示例

### 请求
```bash
curl -X POST "http://192.168.168.213:8888/mod/proxy/com/delete/stype" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "id=1&site_name=example.com&remove_path=0&request_time=...&request_token=..."
```

### 响应
```json
{
  "status": true,
  "msg": "反向代理项目删除成功！"
}
```
