---
sidebar_position: 7
description: 站点默认文档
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
