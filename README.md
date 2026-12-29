# 安心看电影购票小程序

[99源码网 · 项目介绍与原系统资料](https://ym.maptoface.com/archives/57131)

观众从影片列表进入详情，查看影院和放映信息，再通过订单与评价回看消费记录。后台可以分别维护影院、放映厅和影片。

## 原系统运行截图

图片来自原项目的运行记录。公开仓库只提供空表结构，初始化后不会自动出现图中的业务数据。

**图 1　小程序首页与影片推荐**

![小程序首页与影片推荐](docs/1.png)

**图 2　影片列表**

![影片列表](docs/2.png)

**图 3　电影详情**

![电影详情](docs/3.png)

**图 4　后台影片维护**

![后台影片维护](docs/4.png)

## 架构与源码导航

| 层次 | 入口 | 用途 |
| --- | --- | --- |
| 服务端 | [业务控制器](src/main/java/com/controller/DianyingxinxiController.java) | 从请求映射追踪到服务调用 |
| 管理端 | [Vue 工程](src/main/webapp/admin) | 页面、菜单、接口地址 |
| 小程序 | [页面注册表](mp-weixin/app.json) | 登录页与业务页面路由 |

另附 `src/main/webapp/front` 下的 uni-app 源码，可使用 HBuilderX 重新编译微信端。

### 关键数据关系

影院信息见 `yingyuanxinxi`，影厅与影片分别见 `fangyingting` 和 `dianyingxinxi`。业务订单存放在 `orders`，电影评价见 `dianyingpingjia`。

## 在本地运行

建议在隔离开发环境中使用 JDK 8、Maven 3、Tomcat 9、MySQL 5.7 和微信开发者工具。管理端使用 Vue CLI，旧版依赖建议在独立的 Node.js 14 环境安装。

### 1. 准备数据库

在 MySQL 客户端中使用独立的测试库，先将 SOURCE 后的路径替换为 [schema.sql](schema.sql) 的绝对路径。脚本共定义 15 张表。

~~~sql
CREATE DATABASE axk CHARACTER SET utf8mb4;
USE axk;
SOURCE D:/demo/anxinkan-cinema-ssm/schema.sql;
SHOW TABLES;
~~~

### 2. 配置与启动

1. 编辑 [config.properties](src/main/resources/config.properties)，填写本地测试库的 `jdbc_username` 和 `jdbc_password`。仅在本地填写，勿提交凭据。
2. 在项目根目录执行 `mvn clean package -DskipTests`，将 `target/ssm548ua.war` 放入 Tomcat 的 `webapps` 目录，启动 Tomcat。
3. 在 `src/main/webapp/admin` 中依次运行 `npm install` 和 `npm run serve`。使用终端输出的开发地址访问管理端。
4. 在微信开发者工具中导入 `mp-weixin`，选择自己的测试 AppID。先在模拟器验证，真机需另行配置可达的服务地址和合法域名。

### 3. 验证入口与排错

后端基址为 `http://localhost:8080/ssm548ua/`。如接口返回 404，核对 WAR 名、管理端的 `src/utils/base.js`、`vue.config.js` 和微信端 `common/vendor.js` 的地址。检查实际业务请求，应用根路径可能没有首页。

数据库不含默认账号。先通过小程序注册测试用户，后台账号需参考 `UserController.java` 中的登录逻辑自行初始化到 `users` 表。管理端地图使用可选变量 `VUE_APP_AMAP_KEY`，未设置时地图可能不可用。上传文件未随仓库分发，需在本地补充测试素材。

### 4. 业务验证建议

录入一家虚构影院、一个影厅和一部影片，核对详情与订单里的片名和价格。测试订单只在本地创建，不接入真实支付。

## 适用范围

已核对源码入口、数据库表名和配图路径。以上为本地复现步骤，未完成整套系统的编译、数据库导入与联机测试。旧依赖及原有权限逻辑需要进一步审查，仅建议在隔离环境学习。请使用虚构数据，不要开放公网访问。

## 许可

自有代码使用 [MIT](LICENSE)。保留原作者注释，第三方库、界面组件与素材按各自许可使用。
