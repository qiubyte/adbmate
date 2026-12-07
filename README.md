# adbmate

**把 Android 设备管理，搬进 macOS。**

adbmate 是一个用 Tauri 2 + Rust 构建的原生 Android 设备管理器。自动发现设备，把状态、文件、镜像、应用和终端收进同一个窗口——不用在 Finder、终端和一叠脚本之间来回切换。所有数据都来自真实的 adb 命令。

适用于 **Apple silicon（M 系列）· macOS 11 及以上**，当前版本 `0.2.0`。

[官网](https://qiubyte.github.io/adbmate/) · [下载 .dmg](https://github.com/qiubyte/adbmate/releases/latest) · [问题反馈](https://github.com/qiubyte/adbmate/issues)

![adbmate 首页](assets/home.png)

## 功能

- **设备总览** — 型号、Android 版本、电池、CPU、内存、存储、IP 与 ADB 往返延迟，一屏读完，全部实时采样。
- **双栏文件** — 左边这台 Mac，右边 Android 设备。拖拽即传，支持多选复制与移动、右键删除，删前二次确认。
- **屏幕镜像** — 实时画面，点击、滑动、长按都能操作；配完整方向键与 12 个功能键，不用伸手碰手机。
- **应用管理** — 按用户与系统分类，搜索、排序、备份 APK、冻结解冻；APK 从 Finder 拖进来就能装。
- **ADB 终端** — 本机 macOS Shell 与设备 ADB Shell 双模式，流式输出、命令历史、输出搜索一应俱全。
- **设置与偏好** — ADB 路径可自定义，语言与主题可选，启动自动检测设备，并记住上次连接的那台。

## 界面

| 双栏文件 | 屏幕镜像 |
|---|---|
| ![文件管理](assets/files.png) | ![屏幕镜像](assets/control.png) |

| 应用管理 | 双模式终端 |
|---|---|
| ![应用管理](assets/apps.png) | ![终端](assets/terminal.png) |

## 安装

1. **下载 .dmg** — 从 [Releases](https://github.com/qiubyte/adbmate/releases/latest) 取最新版本，目前只提供 Apple silicon 构建。
2. **拖进「应用程序」** — 打开 dmg，把 adbmate 拖到 Applications 文件夹，然后推出磁盘映像。
3. **首次打开** — 若提示「无法验证开发者」，在图标上右键 → 打开即可；也可以执行下面这行命令解除隔离。
4. **连上设备** — 手机打开「开发者选项 → USB 调试」后插线。内置 adb 直接可用，也能在设置里换成系统 adb。

```bash
xattr -dr com.apple.quarantine /Applications/adbmate.app
```

## 常见问题

**支持 Intel Mac 吗？**
目前只提供 Apple silicon（arm64）构建，Intel 机型暂不支持。

**需要自己装 adb 或 Android SDK 吗？**
不需要。安装包里内置了 adb 和 scrcpy server，开箱即用；如果你更信任系统里的 adb，可以在设置页切换路径。

**会上传我的设备数据吗？**
不会。所有命令都在本机执行，没有账号、没有云端同步，也没有遥测上报。

**需要 root 吗？**
不需要。部分信息（比如 MAC 地址）受 Android 系统权限限制，读不到时会明确提示，而不是编一个值给你。

**支持无线调试吗？**
支持。设备通过 Wi-Fi ADB 连上后会与 USB 设备一起出现在列表里，也可以一键断开连接。





