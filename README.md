# 集成处理系统 · 官方网站

为《集成处理系统》（Python / Tkinter 桌面工具）制作的静态官网，包含产品介绍、功能特性、使用流程、下载预留区、QQ 频道入口、常见问题与免责声明。

## 本地查看

直接用浏览器打开 `index.html` 即可，无需安装依赖、无需构建、无需联网。

也可以在当前目录启动一个静态服务器（任选其一）：

```powershell
# Python 3
python -m http.server 8080

# 或 Node.js
npx serve .
```

然后访问 <http://localhost:8080>。

## 目录结构

```
.
├─ index.html               # 页面结构（所有文案都在这里）
├─ assets/
│  ├─ css/style.css         # 视觉样式与响应式布局
│  ├─ js/
│  │  ├─ site-config.js     # 站点配置（版本、下载、GitHub、网页版、QQ 频道、提取码）★ 主要改这里
│  │  └─ main.js            # 交互逻辑
│  └─ img/
│     ├─ logo.svg           # 站点 Logo / 图标
│     └─ og-cover.png       # 社交分享封面（1200 × 630）
├─ downloads/               # 安装包存放目录（预留）
└─ README.md
```

## 开放下载（预留接口）

下载区由 `assets/js/site-config.js` 的 `download` 配置控制：`enabled` 为 `true` 且 `url` 非空时按钮直接打开下载地址；否则显示「通道预留中」并弹出说明。

拿到安装包后，按以下步骤开放：

1. 把安装包放进 `downloads/`，例如 `downloads/集成处理系统_V2.0.zip`；
2. 打开 `assets/js/site-config.js`，把 `download.enabled` 改为 `true`；
3. 按实际情况填写：
   - `url`：安装包相对路径（默认 `downloads/集成处理系统_V2.0.zip`）；
   - `fileName`：下载时保存的文件名；
   - `releaseDate`：更新日期，例如 `"2026-11-20"`；
   - `fileSize`：安装包大小，例如 `"48.6 MB"`；
   - `extractCode`：网盘提取码，默认 `"dq76"`；
   - `sha256`：可选，填写后页面会展示校验值。

```js
download: {
  enabled: true,
  url: "downloads/集成处理系统_V2.0.zip",
  fileName: "集成处理系统_V2.0.zip",
  releaseDate: "2026-11-20",
  fileSize: "48.6 MB",
  extractCode: "dq76",
  sha256: "填写安装包的 SHA-256（可选）"
}
```

保存刷新页面后，按钮会变成「下载 V-2.0 安装包」，状态徽标变为「已开放下载」。
如果之后需要暂时关闭下载，把 `enabled` 改回 `false` 即可，无需改页面结构。

## GitHub 下载入口

- GitHub 仓库地址：<https://github.com/gyqx-sinc/address-file-system>
- 下载区提供「GitHub 下载」按钮和「GitHub 下载路径」地址展示，FAQ、关于卡片与页脚也有入口。
- 地址统一配置在 `assets/js/site-config.js` 的 `github.url`，`main.js` 会把所有带 `data-github-link` 的链接同步为该地址。

修改 `github.url` 即可全站同步；GitHub 链接均在新窗口打开，并带有 `rel="noopener noreferrer"`。

## 网页版便捷处理系统入口

- 网页版地址：<https://gyqx-sinc.github.io/convenient-web-processing-system/>
- 下载区下方提供独立入口卡片，FAQ、关于卡片与页脚也有入口。
- 页面已明确说明：该网站**随缘更新，也可能不再更新**，功能与桌面版不一定同步。
- 所有入口链接使用 `data-webapp-link`，地址统一读取 `site-config.js` 中的 `webApp.url`。点击后由 `main.js` 拦截并打开 `#modal-webapp` 提示弹窗；只有点击弹窗内的「继续访问网页版」（`data-webapp-go`）才会在新窗口打开目标网站。

## QQ 频道与提取码

- QQ 频道地址：<https://pd.qq.com/s/17kjogy4k>
- 网盘提取码：`dq76`

页面中的导航、下载区、下载弹层、关于卡片、FAQ、联系 CTA 和页脚都接入了 QQ 频道入口，统一读取 `site-config.js` 中的 `qqChannel.url`。修改这个地址即可全站同步。

提取码会显示在下载区与下载弹层中，并提供「复制」按钮；修改 `download.extractCode` 即可同步。外部链接均使用新窗口打开，并带有 `rel="noopener noreferrer"`。

> 注意：`file://` 直接打开时点击下载，浏览器是否直接保存取决于浏览器对本地文件下载的限制；部署到 HTTP 服务器后行为最标准。

## 修改文案

- 版本号：`site-config.js` 中的 `version` / `versionTag`，页面中所有 `<span data-version>` 会自动同步。
- 更新日志：`index.html` 中的 `#modal-changelog`，已按程序《用户手册》（manual.txt）的版本信息补全 V-2.0 至 V-1.0.test 的记录。
- 完整免责声明：`index.html` 中的 `#modal-disclaimer`（内容整理自程序内免责声明）。
- 联系方式：`site-config.js` 的 `contactEmail`，以及页面中的 `mailto:` 链接。
- QQ 频道：`site-config.js` 的 `qqChannel.url`，页面中所有 `data-qq-link` 链接会自动同步。
- 网页版入口：`site-config.js` 的 `webApp.url`，页面中所有 `data-webapp-link` 链接会自动同步；更新说明文案位于 `index.html` 的 `#webapp` 与 `#modal-webapp`。
- 提取码：`site-config.js` 的 `download.extractCode`，页面中所有 `data-extract-code` 会自动同步。

> 修改 CSS 或 JS 后，请同步修改 `index.html` 中对应的 `?v=...` 版本参数，避免浏览器继续使用旧缓存。

## 上线建议

- 将整个目录上传到任意静态托管（Nginx、对象存储、GitHub Pages、Cloudflare Pages 均可）。
- 若使用自有域名，记得在托管侧开启 HTTPS。
- 部署后把 `index.html` 中 `og:image` 的地址改成完整域名地址，社交平台分享时才能正确抓取封面。
- 安装包建议同时保留 SHA-256 校验值，方便用户核对文件完整性。
- 页面不引用任何外部字体、脚本或 CDN，可完全离线运行，也适合放在内网。

## 浏览器支持

Chrome / Edge / Firefox / Safari 近两年版本。已适配桌面、平板与手机布局，支持键盘操作、清晰的焦点样式与 `prefers-reduced-motion`；禁用 JavaScript 时正文内容仍然可见。
