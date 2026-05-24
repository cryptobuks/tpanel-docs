---
sidebar_position: 20
title: batch_delete / batch_del_domain
description: 批量删除站点或域名
---

# batch_delete / batch_del_domain

批量删除反向代理站点或域名。

- **路由**：`POST /mod/proxy/com/{action}/stype`

---

## batch_delete — 批量删除站点

### 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_list | 是 | json | JSON 数组，每项含 `id` 和 `site_name`，如 `[{"id":1,"site_name":"a.com"}]` |
| remove_path/d | 否 | int | 是否同时删除网站目录，1 删除，0 保留（默认） |
| reload/d | 否 | int | 是否重载 Nginx，0 不重载（操作完成后自动重载一次） |

### 响应
```json
{
  "status": true,
  "msg": "批量删除站点成功！",
  "data": [{"site_name": "a.com", "status": true}]
}
```

---

## batch_del_domain — 批量删除域名

### 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| id | 是 | int | 站点 ID |
| site_name | 是 | string | 站点名称 |
| domains | 是 | string | 域名列表，换行分隔 |

### 响应
```json
{
  "status": true,
  "data": [{"name": "api.example.com", "status": true, "msg": "删除成功"}]
}
```
