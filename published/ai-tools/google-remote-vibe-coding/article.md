---
title: 沙发上的 vibe coding：用遥控器语音指挥 AI 写代码
date: 2026-11-28
status: published
tags: [vibe-coding, ai-coding, macos, 遥控器]
platform: [公众号, CSDN, 知乎]
collection: AI 工具实战
digest: 谷歌遥控器能不能变成电脑的语音输入器？GitHub 上三个月冒出十几个遥控器改 vibe coding 的开源项目，我逐一对比后在 MacBook Pro 上装了 Remote Buddy，从验包、配对、按键映射到系统听写配置全部实录，还踩到 G9N9N 固件批次的坑，过程和结论都在这篇。
---

最近 GitHub 上有个赛道很火：把电视遥控器改成电脑的语音输入和快捷控制工具。

过去三个月冒出十几个开源项目，星数从几十到三千多。原因不难理解：vibe coding 之后，人在写代码里的角色变了，需求靠说，方案靠看，最后剩下的是按回车批准。审批这个动作用不到全尺寸键盘，家里那只电视遥控器刚好够用：十四颗实体按键，一颗语音麦克风。

我手里正好有一只谷歌 Chromecast 遥控器（G9N9N）和一台 2018 年的 Intel MacBook Pro，花了一个晚上把能找到的项目看了一遍，选出最合适的装上跑通。这篇文章记录三件事：有哪些项目、我选了哪个、怎么装怎么用。

![赛道全景](img/01-赛道全景.jpg)

## 一、网上找到的这些项目

选方案只看两个变量：你手里是哪只遥控器，电脑是哪个系统。

| 遥控器 | macOS | Windows |
| --- | --- | --- |
| 谷歌 G9N9N（Chromecast） | Remote Buddy（189★）、vRemoter（80★） | MoteDeck（303★）、无线麦 Win 版（264★）、vibe-mote（55★） |
| 小米蓝牙遥控器 2 / 2 Pro | 无线麦 SayAll（3191★）、mi-ao（77★） | SayAll Win 版（368★）、无线麦 Win 版、MoteDeck |
| 都不是 / 想跨平台 | axonkey（158★，遥控器鼠标手柄通吃，Mac / Win 双端） | 同左 |

星数截至发稿。Linux 也有 ATVVoice（20★）这类方案；还有用 ESP32-S3 做硬件桥的，遥控器直接变 USB 键盘加麦克风，插任何电脑免驱动。

仓库地址一并给出（GitHub 搜仓库名也能找到）：

**谷歌遥控器（G9N9N / Chromecast）**

- macOS：[github.com/zfdang/remote-buddy](https://github.com/zfdang/remote-buddy)（Remote Buddy）
- macOS：[github.com/VincentKingHsu/vRemoter](https://github.com/VincentKingHsu/vRemoter)（vRemoter）
- Windows：[github.com/HZDavy/MoteDeck](https://github.com/HZDavy/MoteDeck)（MoteDeck，小米遥控器也能用）
- Windows：[github.com/ZSTDJan/windows-remote-mic-app](https://github.com/ZSTDJan/windows-remote-mic-app)（无线麦 Win 版，小米遥控器也能用）
- Windows：[github.com/Tilkmilk/vibe-mote](https://github.com/Tilkmilk/vibe-mote)（vibe-mote）

**小米蓝牙遥控器 2 / 2 Pro**

- macOS：[github.com/HD838A/remote-mic-app](https://github.com/HD838A/remote-mic-app)（无线麦 SayAll）
- Windows：[github.com/GetSayAll/remote-mic-app-windows](https://github.com/GetSayAll/remote-mic-app-windows)（SayAll Win 版）

**跨平台双系统通吃**：[github.com/leowzz/axonkey](https://github.com/leowzz/axonkey)（axonkey）

几个表格装不下的差异：

无线麦 SayAll 是这个赛道星数最高的项目，但 Mac 版只支持小米遥控器 2 和 2 Pro，FAQ 里写明不支持其他型号。手里是谷歌遥控器的话，macOS 上实际可选的就是 Remote Buddy 和 vRemoter 两个。

vRemoter 更轻，但语音功能绑死豆包输入法。Remote Buddy 不绑输入法（豆包、微信、系统听写都能接），十四颗键全部可编程，还能按前台应用分场景设置按键行为。功能差异决定了我的选择：**Remote Buddy**。

这类软件的原理是同一个，讲清楚有助于理解后面的配置，一共三步：

1. 遥控器的语音键走 ATVV 蓝牙协议，把麦克风数据流式传给电脑
2. 驱动把这条音频流混成一个系统级输入设备（Remote Buddy 装完会多出「Remote Buddy Mic」）
3. 软件把遥控器语音键转换成听写或输入法的快捷键，语音转文字由听写或输入法完成

也就是说软件本身不做语音识别，只负责接音频、发快捷键，识别后端随时可以换。

![工作原理](img/02-工作原理.jpg)

## 二、安装步骤

### 第一步：确认系统版本

Remote Buddy 官方要求 macOS 14 以上。

### 第二步：下载并检查安装包

它的 PKG 没做 Developer ID 签名和公证。不签名的安装包要进系统，我没有直接双击，先做了三件事：

1. **字节数对清单**：下载完是 12458880 字节，和官方更新清单里的声明逐位一致
2. **SHA256 留档**：算一遍哈希存底
3. **人工审脚本**：用 pkgutil 拆包读安装脚本——路径全部写死、有防符号链接校验、驱动指纹没变化就不重启系统音频服务，没有可疑动作

检查完再装。装完三样东西都在：App 落位，HAL 用户态驱动就位，音频设备列表里多出「Remote Buddy Mic」。

![向导权限](img/03-向导权限.jpg)

首次启动是八步设置向导，蓝牙、输入监控、辅助功能三项权限逐一点亮，虚拟麦克风自动就绪。输入监控列表里一开始找不到 App，点列表下方的加号手动把「Remote Buddy.app」添加进去再重启应用即可。

### 第三步：配对遥控器

遥控器长按返回键加主页键，指示灯闪烁，Mac 蓝牙设置里出现「Chromecast Remote」，点击连接。注意连上电脑后它会和电视断绑，回电视要用再重新配对。

## 三、配对之后踩到的坑

配对本身顺利，问题出在下一步。App 的连接页显示这台遥控器的完整信息：型号 G9N9N，厂商/产品 ID 18D1/9450，都对得上，但 **HID 版本是 0x011B**。

0x011B 是杰理（Jieli）芯片方案的兼容批次。Remote Buddy 的兼容文档里，这一行是整个矩阵里最麻烦的：固件给系统声明的按键报文是 3 字节，实际只发 2 字节，格式对不上，macOS 蓝牙栈把按键报文整包丢弃。

App 的解法是从系统蓝牙日志里把被丢的报文打捞回来，连接页上写明「按键接入方式：蓝牙日志描述文件」。这条通道能用，但有延迟和丢失率，按键的实际体验是时灵时不灵，按住连发比轻点可靠。

![连接页批次](img/04-连接页批次.jpg)

语音不受按键丢包影响，这个批次的语音收音正常，App 还做了硬件保活，单次上限从 60 秒提到了约 5 分钟。

同一个型号，固件批次决定你是开箱即用，还是走日志打捞通道。买遥控器之前值得把这一条搞清楚。

## 四、使用方法：按键映射

按键映射页里，每颗键都有单击、双击、长按三个槽位。默认值就能用：确定键单击回车、长按发送，返回键取消，主页键切换应用，媒体键控制播放。

两个进阶用法：

**按应用分场景**。映射可以绑定到特定前台应用：终端里确定键是回车，浏览器里同一颗键可以是刷新，其他应用继续走默认。

**五类动作**。基础按键、系统与媒体、打开具体 App、常用语（预先录一段文字，一键发出）、自定义动作。我把 Netflix 键改成了 ⌘V 粘贴，它离拇指最远，不容易误触。

![按键映射总览](img/05-按键映射总览.jpg)

![按键编辑器](img/06-按键编辑器.jpg)

## 五、使用方法：语音输入

语音转文字需要一个后端。生态里默认是豆包输入法，我不想让第三方输入法接管全局打字，用的是 macOS 系统听写，配置三步：

1. 系统设置 → 键盘 → 听写：打开，语言加中文普通话
2. 听写的麦克风源选「Remote Buddy Mic」。这步最容易漏，不选的话听写用的是 Mac 自带麦克风，遥控器的麦等于没接
3. 听写快捷键设自定义 **⌃⌥R**，再到 Remote Buddy 的语音设置里对齐同一个组合

⌃⌥R 是有意挑的：软件默认的 Ctrl+Shift+R 在 Chrome 里是强制刷新，会在浏览器里边听写边刷页面。按键模式选「点按开始、再按结束」，系统听写是开关型，不是按住型。

实测链路：按一下语音键，听写条浮起，口述需求，再按一下，文字落在光标处。

## 六、用下来的实际情况

三条：

躺着能完成审批和语音提需求，不用坐回键盘前，这是这套方案的核心价值。

按键在杰理批次上偶尔吞轻点，按住连发稳。这是硬件批次问题，换批次才能根治。

系统听写短句准确，长句断句碎。口述 prompt 多为短句，够用；不满意就按返回键取消重来。想要更好的识别质量，把后端从系统听写换成豆包或微信输入法即可，链路不用动。

## 七、踩坑清单

1. **买遥控器先看批次**：App 连接页直接显示 HID 版本。0x0110 配 26.2 固件开箱即用；0x011B 杰理方案走日志打捞，按键有损耗。十几块的公模遥控器大概率是后者
2. **未签名软件先验后装**：字节数对官方清单、SHA256 留档、拆包审脚本，三道加起来不超过十分钟
3. **听写麦克风源必须手动切**：漏了这步会以为遥控器坏了
4. **语音快捷键避开浏览器保留组合**：Ctrl+Shift+R 这类高频组合会被抢，用 ⌃⌥R 级别的冷门键
5. **免提收音时别碰其他实体键**：硬件会直接切断音频流，说一半就哑火
