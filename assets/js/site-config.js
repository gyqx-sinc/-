/**
 * ============================================================
 * 集成处理系统 · 官网站点配置
 * ============================================================
 * 下载接口预留在这里。拿到安装包后，按下面三步即可开放下载：
 *
 *   1. 把安装包放进站点根目录的 downloads/ 文件夹；
 *   2. 将 download.enabled 改为 true；
 *   3. 按实际情况填写 url、fileName、releaseDate、fileSize、sha256。
 *
 * 未开放时，页面会显示“通道预留中”，点击下载按钮会弹出说明，
 * 不会出现 404 或指向空白文件。
 * ============================================================
 */
window.SITE_CONFIG = {
  // 软件版本信息（会同步到页面所有出现版本号的位置）
  version: "V-2.0",
  versionTag: "Version-2.0",
  developer: "By-Sinc_33",
  contactEmail: "sinc-studio@gyqx-sinc.us.ci",

  // QQ 频道入口（导航、下载区、页脚、弹层中的链接会统一使用这个地址）
  qqChannel: {
    url: "https://pd.qq.com/s/17kjogy4k"
  },

  // GitHub 仓库 / 下载入口（页面中所有 data-github-link 链接会统一使用这个地址）
  github: {
    url: "https://github.com/gyqx-sinc/address-file-system"
  },

  // 网页版便捷处理系统入口（点击后先弹出更新说明，确认后再在新窗口打开）
  webApp: {
    url: "https://gyqx-sinc.github.io/convenient-web-processing-system/"
  },

  // 下载配置
  download: {
    enabled: true, // 改为 true 后按钮变为真实下载
    url: "https://www.alipan.com/s/r9QjmsdQsEr", // 安装包相对路径
    fileName: "集成处理系统_V2.0.zip", // 下载时保存的文件名
    releaseDate: "2026-09-30", // 例："2026-11-20"；留空显示“待公布”
    fileSize: "41.2MB", // 例："48.6 MB"；留空显示“以实际为准”
    extractCode: "dq76", // 网盘提取码，页面上可一键复制
    sha256: "" // 可选：安装包 SHA-256 校验值
  }
};
