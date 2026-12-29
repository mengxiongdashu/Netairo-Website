# nextAiRO / 星澜科技 — 官网源码

这是官网第一版（与已部署版本一致）的完整静态网页源码。
Default language: English. Chinese switch is available in the header.

## 文件
- index.html — 页面内容与双语文案
- style.css — 响应式页面样式
- site.js — 中英文切换、移动菜单、项目简报生成/复制/下载
- mark.svg — 原创 N 字品牌标志及网站图标

## 本地使用
解压 ZIP，双击 index.html 即可预览。
也可以在解压目录运行 python -m http.server 8000，
然后打开 http://localhost:8000/。

## 部署
上传上述四个网站文件到任何静态网站托管服务（如 Cloudflare Pages、GitHub Pages 或 Nginx 网站根目录）。
无需 npm install、构建命令、数据库或 API 密钥。使用托管服务实际提供的域名绑定说明配置 DNS 和 SSL；不要把其他托管平台的 DNS 记录混用。

说明：产品路线图是规划内容，项目简报为本地工具，不会发送到服务器。
