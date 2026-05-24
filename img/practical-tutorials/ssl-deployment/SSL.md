# SSL其他平台部署教程

使用场景：当给网站部署了证书，需要CDN同步证书，以及有多台面板，面板上的网站同步部署下证书的时候，可以使用此功能。

注：目前此功能只能是再主服务器面板上已存在的证书来部署，也就是只负责部署。

## 使用场景一：宝塔面板

### 面板网站证书部署

场景：B机器的网站需要部署通配符证书，但是不需要登陆面板再操作

![image-20260105165414487](C:\Users\bt.cn\Desktop\SSL\image-20260105165414487.png)

前提：要打开API接口

![image-20260105121419933](C:\Users\bt.cn\Desktop\SSL\image-20260105121419933.png)

#### 部署过程：

再A机器上打开SSL-部署授权-点击授权管理并填写好对应信息（如同部署失败，可以勾选授权时的”是否忽略SSL“）
![image-20260105164309747](C:\Users\bt.cn\Desktop\SSL\image-20260105164309747.png)

添加完成后，点击-新部署目标，这里可部署选项，先最单站点，也可以多站点，或docker，输入站点名后提交
![image-20260105164454434](C:\Users\bt.cn\Desktop\SSL\image-20260105164454434.png)

提交后，点击部署，并选择对应ssl证书，提交
![image-20260105164633180](C:\Users\bt.cn\Desktop\SSL\image-20260105164633180.png)

#### 查看结果：

检验B机器，发现证书已经部署上去了
![image-20260105165020114](C:\Users\bt.cn\Desktop\SSL\image-20260105165020114.png)



## 使用场景二：

### 宝塔云WAF同步证书

场景：B机器安装云WAF，用来做防护，已添加了防护网站，需要做防护

![image-20260105170045552](C:\Users\bt.cn\Desktop\SSL\image-20260105170045552.png)

前提：云WAF也是需要打开API接口的
![image-20260105170353827](C:\Users\bt.cn\Desktop\SSL\image-20260105170353827.png)

#### 部署过程：

A机器上同样添加云WAF的授权管理，填写接口地址+密钥信息（如同部署失败，可以勾选授权时的”是否忽略SSL“）

![image-20260105170421707](C:\Users\bt.cn\Desktop\SSL\image-20260105170421707.png)

添加后，点击”新增部署项目“添加一个云WAF的证书部署，并提交
![image-20260105170745492](C:\Users\bt.cn\Desktop\SSL\image-20260105170745492.png)

提交后，一样去部署提交
![image-20260105170826159](C:\Users\bt.cn\Desktop\SSL\image-20260105170826159.png)

![image-20260105170915766](C:\Users\bt.cn\Desktop\SSL\image-20260105170915766.png)

#### 查看结果：

检查下云WAF上的情况，正常
![image-20260105170958469](C:\Users\bt.cn\Desktop\SSL\image-20260105170958469.png)

## 使用场景三：

### 使用CDN并同步证书

当网站使用了cdn后，宝塔面板需要勾选cdn，且部署证书也要同步到cdn平台，否则会显示不安全
本次实验使用阿里云cdn方式，其他的云厂商方式类似一样的

场景：宝塔上部署了ssl证书，但是cdn没有部署，需要给cdn部署

![image-20260105173224641](C:\Users\bt.cn\Desktop\SSL\image-20260105173224641.png)

![image-20260105173303140](C:\Users\bt.cn\Desktop\SSL\image-20260105173303140.png)

创建阿里云AccessKey

![image-20260105173937088](C:\Users\bt.cn\Desktop\SSL\image-20260105173937088.png)

#### 部署过程：

A机器上添加阿里云CDN的的信息，同样再SSL-部署授权-授权管理-添加接口
![image-20260105174354856](C:\Users\bt.cn\Desktop\SSL\image-20260105174354856.png)

添加完成后，再次点击”新增部署目标“-”部署到阿里云CDN“，并提交
![image-20260105175042987](C:\Users\bt.cn\Desktop\SSL\image-20260105175042987.png)

再次点击部署，并选择好证书
![image-20260105175210518](C:\Users\bt.cn\Desktop\SSL\image-20260105175210518.png)

#### 查看结果：

提交后查看对应的CDN方面，正常了

![image-20260105181039330](C:\Users\bt.cn\Desktop\SSL\image-20260105181039330.png)

## 使用场景四：

### 同步雷池WAF

场景：面板更新了证书，需要同步到雷池WAF上

![image-20260106092623111](C:\Users\bt.cn\Desktop\SSL\image-20260106092623111.png)

![image-20260106092706490](C:\Users\bt.cn\Desktop\SSL\image-20260106092706490.png)

前提：雷池WAF开启了API Token

![image-20260106092842208](C:\Users\bt.cn\Desktop\SSL\image-20260106092842208.png)

#### 部署过程：

A机器添加雷池WAF的PAI Token（如同部署失败，可以勾选授权时的”是否忽略SSL“）

![image-20260106093126895](C:\Users\bt.cn\Desktop\SSL\image-20260106093126895.png)

保存后，再次新增部署目标
![image-20260106093245600](C:\Users\bt.cn\Desktop\SSL\image-20260106093245600.png)

![image-20260106093307134](C:\Users\bt.cn\Desktop\SSL\image-20260106093307134.png)

提交后，点击部署，并选择对应证书，再次提交
![image-20260106093446908](C:\Users\bt.cn\Desktop\SSL\image-20260106093446908.png)

#### 查看结果：

从雷池WAF查看到，已经同步了

![image-20260106093803671](C:\Users\bt.cn\Desktop\SSL\image-20260106093803671.png)