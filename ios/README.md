# 智慧山工院 · iOS 原生壳（IPA）

这个目录用于把网页版打包成一个 **原生 iOS App**（WKWebView 全屏容器），
效果是：顶部状态栏区域直接是网页的蓝色标题栏，没有 Safari / PWA 的顶部玻璃层，和参考图一致。

> 我这边是 Windows，没有 Xcode，所以不能直接生成可安装的 IPA。
> 但这里已经准备好工程和自动构建脚本：**用 GitHub 免费的 macOS 服务器编译出 unsigned.ipa**，
> 你下载后用 Sideloadly / AltStore 用自己的 Apple ID 自签安装即可。

---

## 一、编译出 IPA（5 分钟，免费）

1. 注册/登录 GitHub，新建一个空仓库（Private 也可以）
2. 把 `smart-sgy` 文件夹里的**全部内容**（含隐藏的 `.github` 文件夹）上传到仓库根目录
   - 网页端：Add file → Upload files，把文件拖进去
   - 注意：`index.html` 要在仓库根目录
3. 进入仓库的 **Actions** 标签页
   - 首次会提示启用 workflows，点 **I understand my workflows, go ahead and enable them**
   - 左侧选 **build-ios-ipa** → 右侧 **Run workflow** → **Run workflow**
4. 等 3~5 分钟，任务变绿后点进去，在页面底部 **Artifacts** 下载 **SmartSGY-unsigned-ipa**
5. 解压得到 `SmartSGY-unsigned.ipa`

## 二、用 Apple ID 自签并安装（Windows）

1. 电脑安装 **Sideloadly**（sideloadly.io）和 **iTunes**（微软商店版即可，用于驱动）
2. 手机用数据线连电脑，Sideloadly 里选择你的 iPhone
3. 把 `SmartSGY-unsigned.ipa` 拖进 Sideloadly 的 IPA 框
4. Apple account 填你的 Apple ID，点 **Start**
   - 免费账号签名 **7 天有效**，到期重新签一次即可
   - 付费开发者账号（$99/年）签名 1 年有效
5. 手机上：设置 → 通用 → VPN与设备管理 → 信任你的开发者证书
6. 回到桌面打开「智慧山工院」

## 三、说明

- App 内的网页文件全部打包在安装包里，**完全离线**，不需要电脑或服务器
- 请假数据保存在 App 本地（WKWebView 的 localStorage）
- 原生 App 的顶部状态栏文字是白色、背景就是网页的蓝色标题栏，不会再出现白色玻璃层
- 想改内容：改仓库根目录的网页文件 → 重新跑一次 Actions → 重新签名安装

## 文件结构

```
ios/
  project.yml              # XcodeGen 工程描述
  Sources/
    AppDelegate.swift      # 启动入口（蓝色窗口背景）
    WebViewController.swift# 全屏 WKWebView，加载 Bundle 里的 web/index.html
  web/                     # 由 CI 自动从仓库根目录复制（index.html + assets）
.github/workflows/ios.yml  # GitHub Actions：自动编译 + 打包 unsigned IPA
```
