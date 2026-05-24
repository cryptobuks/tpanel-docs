---
sidebar_position: 8
title: get_domain_list
description: 获取指定站点的域名列表及 HTTPS 端口
---

# get_domain_list

获取站点的所有绑定域名及其健康状态、HTTPS 端口信息。

- **路由**：`POST /mod/proxy/com/get_domain_list/stype`
- **action**：`get_domain_list`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| id | 是 | int | 站点 ID |
| site_name | 是 | string | 站点名称 |

## 输出参数
| 参数名称 | 类型 | 描述 |
|----------|------|------|
| domain_list | list | 域名列表，每项含 name, port，healthy=0 表示域名不在 JSON 配置中 |
| https_port | string | HTTPS 端口号，未开启 SSL 时返回 `未开启HTTPS` |

## 示例

### 响应
```json
{
  "status": true,
  "data": {
    "domain_list": [
      {"name": "example.com", "port": 80, "healthy": 1},
      {"name": "www.example.com", "port": 80, "healthy": 1}
    ],
    "https_port": "443"
  }
}
```
