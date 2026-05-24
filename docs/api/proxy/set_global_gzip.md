---
sidebar_position: 9
title: set_global_gzip
description: 设置反向代理站点全局 Gzip 压缩
---

# set_global_gzip

开启或关闭反向代理站点的全局 Gzip 压缩。

- **路由**：`POST /mod/proxy/com/set_global_gzip/stype`
- **action**：`set_global_gzip`

## 输入参数
| 参数名称 | 必选 | 类型 | 描述 |
|----------|------|------|------|
| site_name | 是 | string | 站点名称 |
| gzip_status/d | 是 | int | 1 开启，0 关闭 |
| gzip_min_length | 否 | string | 最小压缩长度，默认 `10k` |
| gzip_comp_level | 否 | string | 压缩级别，默认 `6` |
| gzip_types | 否 | string | 压缩类型，默认涵盖常见文本和图片格式 |

## 示例

### 请求
```bash
curl -X POST ".../mod/proxy/com/set_global_gzip/stype" \
  -d "site_name=example.com&gzip_status=1&gzip_min_length=10k&gzip_comp_level=6"
```

### 响应
```json
{"code": 0, "status": true, "msg": "设置成功！"}
```
