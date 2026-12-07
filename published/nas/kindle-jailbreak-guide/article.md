---
title: 吃灰 Kindle 复活指南（一）：选型、越狱到装齐核心插件完整实操
date: 2026-12-07
status: published
collection: NAS
tags: [Kindle, 越狱, LanguageBreak, KOReader, linkss]
platform: [公众号, CSDN, 知乎]
digest: 国区 Kindle 商店关停后，吃灰的老墨水屏还能怎么盘活？从固件版本与越狱工具选型讲起，以 Kindle 8 咪咕版（5.16.2.1.1）为例，实操拆解 LanguageBreak 越狱、Hotfix 固化、MRPI、KUAL、KOReader 与 linkss 屏保底座的完整装机流程，附上 6 个真实踩坑解法，照着做就能让老设备重新开工。
---

亚马逊中国区 Kindle 服务关停后，手头那台吃灰多年的老设备，除了盖泡面，其实还有更好的归宿。

只要完成越狱，老 Kindle 不仅能彻底摆脱原生系统的格式限制，还能通过自定义屏保插件，改造成一块超长续航的桌面墨水屏看板。

这篇文章先把最基础的三件事讲透：哪些型号和固件能越狱、越狱之后能带来什么、以及以我手头的 **Kindle 8 咪咕版（固件 `5.16.2.1.1`）** 为例，一步步完成越狱和全套核心插件安装。

## 一、Kindle 越狱选型：哪些型号与固件能越狱

![Kindle 固件与越狱工具选型矩阵](img/01-firmware-matrix.jpg)

在 Kindle 折腾圈里，**能不能越狱主要看固件版本，而不是只看机型**；但不同机型的“停更最终版固件”，决定了它越狱的难易程度。

在 Kindle 主页右上角菜单依次进入 `全部设置 → 设备选项 → 设备信息`，即可看到当前固件版本号。

| 固件版本范围 | 常见覆盖机型 | 对应越狱工具 | 核心特点与前提 |
| :--- | :--- | :--- | :--- |
| `<= 5.16.2.1.1` | Kindle 7/8（含咪咕版）、KPW2/3（均停更在此版本），及未升级的 KPW4/5、KO1/2/3、KV | **LanguageBreak** | 利用演示模式与语言选择漏洞，全程离线、无需登录亚马逊账号，最适合国行与咪咕版 |
| `5.16.3 ~ 5.18.0` | KPW4/5、Kindle 10/11、Oasis 2/3、Scribe 等中新版固件 | **WinterBreak** | 基于 Mesquito / 浏览器漏洞，通常要求设备处于已注册状态 |
| `5.18.1 ~ 5.18.5` | 较新推送固件的广告版设备 | **AdBreak** | 利用锁屏广告渲染漏洞（2025 年发布），需带广告版本触发 |
| `>= 5.18.6` | 最新固件及新款机型 | 查官方向导 | 需在 `kindlemodding.org` 的 Jailbreaking Wizard 输入序列号前缀与版本号匹配最新方案 |

如果是专门想低成本收一台二手 Kindle 拿来做阅读或桌面看板，**Kindle 8（含咪咕版）** 或 **Kindle Paperwhite 3（KPW3）** 是很稳妥的选择。

原因很直接：这两款机型的官方最终停更固件就是 `5.16.2.1.1`，刚好落在 `LanguageBreak` 支持的最高版本上，不用担心联网后被自动推送到封堵漏洞的新固件；而且 `LanguageBreak` 全程离线，不需要折腾外区亚马逊账号。

另外需要记住一个架构分水岭：固件 `<= 5.16.2.1.1` 属于软浮点（`armel`），后续安装 KOReader 必须选择 `kindlepw2` 版本；固件 `>= 5.16.3` 属于硬浮点（`armhf`），必须选择 `kindlehf` 版本。选错版本无法启动。

## 二、越狱之后能做什么

![Kindle 越狱后核心插件生态能力](img/02-plugin-stack.jpg)

越狱不会破坏 Kindle 原生系统，而是开放安装第三方插件的权限。装齐基础生态后，主要解决三类痛点：

1. **全格式电子书自由（KOReader）**
   原生系统不支持 USB 直接拷贝 EPUB，国区邮箱推送也已停服。安装开源阅读器 **KOReader** 后，可直接读取 EPUB、PDF、MOBI、AZW3、TXT 以及 CBZ/CBR 漫画，还支持局域网 Wi-Fi 传书、Calibre 无线同步、OPDS 书库和 StarDict 词典。
2. **小屏 PDF 阅读体验大幅改善**
   KOReader 内置自动切白边、文字重排（Reflow）与分栏阅读功能，6 寸老屏看技术文档和论文不再费眼。
3. **解锁自定义屏保与桌面看板底座（linkss + Online ScreenSaver）**
   原生 Kindle 将锁屏壁纸写死在只读分区，无法替换。安装 **linkss（ScreenSavers Hack）** 后，屏保目录会被重定向到用户可见的 U 盘路径；再配合 **Online ScreenSaver** 定时唤醒 Wi-Fi 拉取 600×800 PNG 图片，就能把老 Kindle 变成显示每日待办、天气日历或实时数据的桌面摆件。

## 三、完整实操：Kindle 8 咪咕版（5.16.2.1.1）越狱与装机

![Kindle 8 咪咕版四阶段越狱与装机链路](img/03-jailbreak-flow.jpg)

下面以 **Kindle 8 咪咕版（固件 `5.16.2.1.1`）** 为例，还原从零越狱到装齐 `Hotfix + MRPI + KUAL + KOReader + linkss + Online ScreenSaver` 的完整操作步骤。

### 准备工作：集齐 6 个核心安装包

先在电脑上新建一个目录，下载并解压以下组件：

1. **LanguageBreak**（GitHub `notmarek/LanguageBreak`）：解压后包含 `LanguageBreak` 文件夹，以及各语言对应的 `Update_hotfix_languagebreak-*.bin`。
2. **MRPI**（MobileRead NiLuJe Snapshots，`kual-mrinstaller-*.tar.xz`）：插件包安装器，解压后得到 `extensions` 与 `mrpackages` 两个目录。
3. **KUAL（coplate 版）**（`KUAL-*.tar.xz`）：插件启动器。固件 5.9 及以上必须选 **coplate Booklet** 版，取出 `Update_KUALBooklet_*_install.bin`。
4. **KOReader**（GitHub `koreader/koreader`）：下载 **`koreader-kindlepw2-*.zip`**，不要下成 `kindlehf`。
5. **linkss**（NiLuJe Snapshots，`kindle-linkss-0.25.N-*.tar.xz`）：屏保底座，取出 `Update_linkss_0.25.N_install_pw2_and_up.bin`。
6. **Online ScreenSaver**（GitHub / MobileRead `onlinescreensaver`）：定时联网拉图屏保插件。

### 阶段 1：越狱前检查

动手前先确认三件事，避免中途翻车：

1. **备份书籍**：越狱过程会清空设备内容，先连电脑备份 `documents` 目录下有价值的电子书。
2. **关闭锁屏密码并开启飞行模式**：如果设了密码锁务必先取消（万一忘记导致卡死，密码框输入 `111222777` 可强行重置）；全程开启飞行模式保持离线。
3. **清理根目录更新残留**：确认 Kindle 根目录下没有任何 `.bin` 或 `update.bin.tmp.partial` 文件。

### 阶段 2：进入演示模式并写入 LanguageBreak

1. 安全弹出并拔掉数据线。
2. 回到 Kindle 主页，在顶部搜索栏输入 `;enter_demo` 并按回车（屏幕无弹窗提示属于正常现象），等待 2～3 秒后手动重启 Kindle。
3. 重启后进入演示模式（Demo Mode）向导（若停在“展示机无内容或未连接网络”，先点击“配置设备”）：
   - Wi-Fi 设置：跳过
   - 店铺注册（Store Registration）：随便填几个字符跳过
   - 搜索演示内容：跳过
   - 演示类型：选择 **Standard（标准）**
   - 提示导入内容（Sideload content）：点击 **Done（完成）**
4. 配置完成后会进入演示屏保轮播页，使用**隐藏手势**跳回主界面：**双指轻点屏幕右下角后抬起，紧接着单指从右向左大幅滑动**。
5. 回到主界面后，在顶部搜索栏输入 `;demo` 并回车，进入演示菜单，点击 **导入内容（Sideload Content）**。
6. 用数据线连接电脑，将解压得到的 `LanguageBreak/LanguageBreak/` 文件夹内的全部内容（包含隐藏目录 `.demo`、`documents/dictionaries/` 下的触发文件、`jb`、`patchedUks.sqsh`、`DONT_CHECK_BATTERY`）合并覆盖复制到 Kindle 根目录。

### 阶段 3：触发越狱并安装 Hotfix 固化

1. 在电脑右下角安全弹出 Kindle 盘符，拔掉数据线。
2. 回到 Kindle 的 `;demo` 菜单，点击 **销售设备（Resell Device）**，在弹窗中确认 **销售 / 确定**。
3. 几秒后屏幕会出现“请按电源键启动（Press power button to start）”画面。建议此时立刻重新插回数据线，趁 USB 窗口期再次覆盖写入 `LanguageBreak` 文件夹内容后安全弹出。
4. 拔掉数据线，按住电源键启动 Kindle，几秒后会弹出语言选择菜单，选择 **中文（简体）**（位于日语下方、`Pseudot` 上方）。
5. 设备自动重启，屏幕上滚出 `languagebreak by marek` 日志文字，说明越狱漏洞已成功触发。
6. 重启完成进入界面后（Wi-Fi 继续跳过），在顶部搜索栏输入 `;uzb` 并回车，将 Kindle 插回电脑。此时根目录可见 `LanguageBreakRan` 与 `languagebreak_log` 文件。
7. 将 `Update_hotfix_languagebreak-zh-Hans-CN.bin` 复制到 Kindle 根目录，安全弹出拔线。
8. 在 Kindle 上进入设置（或在搜索栏输入 `;dsts` 回车），点右上角 `⋮` 选择 **更新您的 Kindle** 并确认。
9. 屏幕提示 `update success` 并进入 `resetting` 自动重启。重启后再连电脑查看根目录：`.demo` 目录已自动清除，新增了 `mkk`、`libkh`、`rp` 文件夹，越狱彻底固化。

### 阶段 4：一次性安装 MRPI、KUAL、KOReader、linkss 与 Online ScreenSaver

将 Kindle 连回电脑（假设盘符为 `E:\`），按以下目录结构一次性拷入全部核心组件：

```text
E:\
├── extensions\
│   ├── MRInstaller\          <- 来自 MRPI
│   ├── koreader\             <- 来自 KOReader (kindlepw2)
│   └── onlinescreensaver\    <- 来自 Online ScreenSaver
├── koreader\                 <- 来自 KOReader (kindlepw2)
└── mrpackages\
    ├── Update_KUALBooklet_*_install.bin           <- 来自 KUAL (coplate)
    └── Update_linkss_0.25.N_install_pw2_and_up.bin <- 来自 linkss
```

拷完之后先别急着拔线，顺手打开 `E:\extensions\onlinescreensaver\bin\config.sh`（务必使用支持 Unix LF 换行的编辑器，如 VS Code），将默认的网络连通检测域名改为国内可通的地址：

```sh
TEST_DOMAIN="www.baidu.com"
```

接下来执行安装与验证：

1. 安全弹出并拔掉数据线。
2. 在 Kindle 主页顶部搜索栏输入 `;log mrpi` 并回车。屏幕会依次滚动安装 KUAL 与 `linkss` 的日志（约 20～40 秒），装完后书库里会出现名为 **KUAL** 的图标。
3. **手动重启一次 Kindle**，让 `linkss` 屏保底座生效并初始化 `linkss/screensavers` 目录。
4. 重启后点开 **KUAL → KOReader → Start KOReader**，成功进入 KOReader 界面即全部安装完成。

## 四、实操踩坑记录与避坑清单

![Kindle 越狱实操六坑避坑清单](img/04-six-pitfalls.jpg)

整套流程走下来，有 6 个实操中真实遇到过的坑，提前避开可以少走弯路：

1. **看书界面找不到顶部搜索栏**
   在 5.16 新 UI 中，从屏幕最顶边往下滑弹出的是快捷控制菜单（飞行模式、同步、全部设置）。想要返回主页，需要**轻点**屏幕顶部偏下约 1～2 cm 处（不要滑动）唤出阅读工具栏，再点左上角 `< 图书馆`。
2. **演示模式的隐藏手势反复无效**
   先确认已经点过“配置设备”走完向导。Kindle 8 采用红外触控屏，两指靠太近会被误判成单指。正确做法是食指与中指分开约 1.5 cm 同时轻点右下角并迅速抬起，紧接着在下半屏从右向左大幅滑动。如果只是切换了展示图，说明前面的双指轻点未识别，拉开指距重试即可。
3. **“销售设备”后二次插线的窗口期极窄**
   出现“请按电源键启动”后，系统挂载 USB 的窗口只有几秒钟，插晚了电脑可能无法识别盘符。建议提前把数据线拿在手里，画面一变立刻插上。即使没赶上、导致后续刷 Hotfix 提示更新失败并重启，也不会变砖，重新走一遍 `;enter_demo` 即可。
4. **在 KOReader 中插电脑识别不到 U 盘**
   如果电脑发出连接提示音，但 Kindle 盘符显示 0 字节无法打开，多半是因为设备仍停留在 KOReader 界面。只需在 KOReader 弹窗选择启动 USB 存储，或直接退出 KOReader 回到 Kindle 原生主页再拔插数据线。
5. **选错架构包与配置文件换行符问题**
   `5.16.2.1.1` 必须使用 `kindlepw2` 版 KOReader 与 `coplate` 版 KUAL。另外 `onlinescreensaver/bin/config.sh` 是 Linux Shell 脚本，切忌用 Windows 自带记事本保存成 CRLF 换行，否则脚本在 Kindle 上会直接失效；同时必须把 `TEST_DOMAIN` 从 `www.google.com` 改为 `www.baidu.com`，避免国内网络误判为断网。
6. **刷完后界面变成英文的切换路径**
   Kindle 原生系统：顶部下滑 → `All Settings` → `Language & Dictionaries` → `Language` → `简体中文` → `OK`。KOReader：点顶部菜单 → 齿轮图标 → `Language` → `中文（简体）`，按提示重启生效。

到这里，老 Kindle 的软件底座已经全部就位——阅读交给 KOReader，屏保交给 `linkss` 与 `Online ScreenSaver`。

---

你手头吃灰最久的一台老电子设备是什么，最后是怎么被重新用起来的？

下一篇拆如何把越狱后的 Kindle 改造成专属墨水屏自定义桌面，通过轻量服务定时刷新每日待办清单与实时数据，关注不迷路。零基础玩转科技工具。
