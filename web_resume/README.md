# Web Resume（纯前端单页 + CDN）

## 你得到了什么
- 单页面（SPA 风格）个人主页：顶部名字/标语、照片轮播、个人简介、联系方式、底部社交链接
- 右上角「与我对话」按钮 + 右下角浮动气泡（双入口）
- 弹出式聊天窗口（桌面右下角浮窗、移动端全屏），包含：
  - 头部（助手名、在线状态、最小化/关闭）
  - 欢迎语
  - 气泡消息（左右分列、时间戳、淡入）
  - 打字指示（三点动画）
  - 发送流程（回车发送、Shift+Enter 换行、按钮禁用/启用）
  - AI 回复打字机效果
  - 对话历史 localStorage 持久化、清空对话

## 使用的 CDN
- Google Fonts：Inter / Noto Sans SC
- Font Awesome：图标
- Swiper：照片轮播

## 怎么改成你自己的信息
打开 `app.js`，修改文件顶部的 `resumeData`：
- `name` / `role` / `tagline` / `about`
- `tags`（关键词）
- `contact`（邮箱/微信等）
- `socials`（GitHub/LinkedIn 等）
- `projects`（作品列表，用于聊天回答）

## 怎么替换轮播图片
打开 `index.html`，在 `#photoSwiper` 的 `swiper-slide` 中替换 `img src` 和 `figcaption`。

## 本地预览（重要）
直接双击打开 `index.html` 通常也能看，但建议用本地静态服务器（避免某些浏览器限制）：

### 方式 A：PowerShell（Windows 10 自带 Python 时）
```powershell
python -m http.server 5173
```
然后浏览器打开 `http://localhost:5173/`。

### 方式 B：Node（如果你装了）
```powershell
npx serve .
```

