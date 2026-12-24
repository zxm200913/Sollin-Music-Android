# Sollin Music Android（极简纯净版）

专为安卓手机竖屏与单手触控重构的 Capacitor 原生安卓工程：

## 精简与优化项
- **彻底去除多余按键**：移除桌面窗口控制栏、侧边栏、账号登录入口、在线音源切换、版本更新弹窗、下载管理、桌面悬浮歌词、评论与桌面设置项。
- **底部 3 标签极简导航**：仅保留「曲库」「喜欢」「外观」三个核心入口。
- **单手友好播放体验**：悬浮迷你播放条仅保留封面、曲名、播放/暂停与下一曲；点击展开沉浸式全屏播放页（含进度条、上一曲/播放暂停/下一曲、循环模式、喜欢与倍速切换），支持安卓锁屏/通知栏 `MediaSession` 媒体控制。
- **全网流行主题与背景**：内置 10 款流行配色主题（Catppuccin、Tokyo Night、赛博霓虹、Spotify 绿、樱花粉等）与 10 款动态流光氛围背景（极光流光、液态玻璃、日落余晖、东京雨夜等）。

## 一键生成可安装 APK
1. **GitHub Actions 云端自动打包（推荐，无需本地配置 Android SDK）**：
   - 将本目录推送到任意 GitHub 仓库的 `main` 分支（或手动触发 Actions）。
   - 自动运行 `.github/workflows/build-android.yml`，完成后在 Actions 页面的 **Artifacts** 直接下载 `Sollin-Music-Android-APK`（内含 `app-debug.apk`）。
2. **本地 Android Studio 打包**：
   - 运行 `npm install && npm run android:sync && npm run android:open`，在 Android Studio 中点击 `Build → Build Bundle(s) / APK(s) → Build APK(s)`。

## 仓库结构说明

文本源码已展开到仓库根目录，可直接查看和修改。应用图标、启动图等 PNG 文件与 `android/gradle/wrapper/gradle-wrapper.jar` 保留在根目录的 `Sollin-Music-Android-Project.zip` 中；GitHub Actions 打包时会自动从该压缩包补齐这些二进制文件。本地构建前也需要先从压缩包中补齐它们。
