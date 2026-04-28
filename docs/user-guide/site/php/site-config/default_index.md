---
sidebar_position: 7
title: "站点默认文档设置"
description: 在宝塔面板站点配置中管理 index.php、index.html、default.html 等默认文档，调整匹配优先级、新增自定义首页文件，确保根 URL 访问时返回正确的入口页面。
keywords: [默认文档, index.php 设置, 站点首页文件, 宝塔面板默认页面, 首页优先级]
tags: [站点配置, 默认文档]
---
# 默认文档

本文将介绍如何配置站点默认文档。

## 操作步骤

1. 登录宝塔面板。点击左侧导航栏的`网站`，进入网站列表页面。

2. 选择需要管理域名的站点，点击对应站点的域名
   
   ![选择站点](/img/select-site.png)

3. 在弹出的窗口中，点击左侧导航栏的`默认文档`，进入默认文档页面。
   
   ![默认文档](/img/default_index.png)

:::info[说明]
   - 在宝塔面板中建立的站点都会包含以下的默认站点文档（index.php、index.html、index.htm、default.php、default.htm、default.html）
   - 如果没有经过特殊设置指定，该站点会通过访问以上的文档名称来进行访问默认站点。
   - 如果你不想使用index.**等名称，可以自己添加新的默认文档
   - 例如可以添加：1.html，就可以在访问该站点根目录下的1.html作为默认打开页。
:::
