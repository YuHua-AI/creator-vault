---
title: 登录 Antigravity 提示地区不可用？Google 账号改区实录与 agy 终端上手对比
date: 2026-12-01
status: published
tags: [antigravity, gemini, claude-code, ai-coding, cli]
platform: [公众号, CSDN, 知乎]
collection: AI 工具实战
digest: 登录 Antigravity 卡在地区不可用？实录核对网络出口、提交 Google 账号关联地区变更、配置俄勒冈免税州账单地址的完整排坑流程，并实测安装 Antigravity CLI（agy），与 Claude Code 做逐项上手对比。
---

最近 Gemini 4 Neon 讨论度很高，我顺手翻出去年领的 Google AI Pro（5 TB）学生优惠账号——优惠期 12 个月，账单显示 £0/月，一直闲着没怎么用。

![Google AI Pro 学生优惠方案](img/01-google-ai-pro.jpg)

装好 Google Antigravity 准备直接开干，结果登录第一屏就吃了一记闭门羹：

> Sorry, this account is ineligible to use Antigravity.
> Your current account is not eligible for Antigravity, because it is not currently available in your location.

![Antigravity 地区不可用报错](img/02-antigravity-ineligible.jpg)

这篇记录两件事：怎么一步步把账号地区限制解开，以及跑通之后装上终端版 Antigravity CLI（`agy`）的实测感受——顺便和日常在用的 Claude Code 放在一起做个对照。

## 一、为什么出口在海外还是被拒

先说结论：**Antigravity 校验的不只是你此刻的网络出口，更看 Google 账号后台绑定的「关联国家/地区」**。

很多老 Google 账号早年注册或长期使用下来，后台关联地区默认落在不支持的区域。即使你当前网络出口已经切到美国，只要账号档案里的地区没改，登录阶段照样会直接判 `ineligible`。

想把这件事彻底理顺，其实就三步：先确认出口地区、再提交官方关联地区修改表单、最后把支付资料里的账单地址同步好。

![账号改区三步闭环](img/03-region-fix-flow.jpg)

## 二、三步解除账号地区限制

### 第一步：确认当前网络出口地区

动手填表之前，先确认浏览器此刻对外暴露的出口地址，避免表单填的州和实际出口对不上。

打开 `https://ipleak.net/`，重点看两项：

1. **Your IP addresses**：确认识别出的国家与州（我这边是 `United States - California`）
2. **WebRTC detection**：确认没有暴露其他地区的地址，与上方主出口保持一致

![ipleak 出口检测结果](img/04-ipleak-check.jpg)

记下这里显示的国家与州名，下一步提交表单时直接对齐。

### 第二步：提交 Google 关联地区变更表单

打开 Google 官方的地区关联修改入口：`https://policies.google.com/country-association-form`。

页面很短，按实际情况填两处：

- **选择地区 / 子地区**：与上一步核对的出口地区保持一致（我选的「美国 - 加利福尼亚州」）
- **关联原因**：按截图中勾选「经常使用虚拟专用网」对应的那一项——实测目前选这条理由审核通过率较稳

![Google 关联地区修改表单](img/05-country-form.jpg)

核对无误后点击「提交」，页面会提示请求已受理，后续结果通过邮件通知。

### 第三步：调整 Google Pay 账单地址

关联地区和支付资料在 Google 体系里是分开维护的。如果后续打算续费订阅或购买其他服务，建议顺手打开 `https://pay.google.com`，进入设置里的「地址」栏同步改成美国地址。

选州时有一个实用细节：挑美国的免税州（例如 **Oregon 俄勒冈州**），后续涉及付费扣款时可以省下大约 7%~10% 的消费税。

![Google Pay 俄勒冈州地址设置](img/06-google-pay-oregon.jpg)

## 三、等待审核生效与登录验证

表单提交后不用反复刷新，等了大概半小时到一个小时，邮箱里收到 Google 支持团队的确认邮件。

邮件里写得很清楚：之前关联的国家/地区是「中国」，当前已变更为「美国 — 加利福尼亚州」。

![Google 审核通过邮件](img/07-approval-email.jpg)

收到这封邮件后，重新打开 Antigravity 走一遍登录流程，报错消失，直接进了工作台。点开底部模型下拉菜单，能看到完整的可用列表：Gemini 4 Neon（High）、Gemini 4 Carbon、Gemini 4 Hydrogen，以及 Claude Opus 5.5、Claude Sonnet 5.5 等模型都在列。

![Antigravity 登录成功与模型列表](img/08-antigravity-models.jpg)

## 四、切回终端流：安装 Antigravity CLI（`agy`）

桌面客户端能用，但我平时写代码、改文档已经习惯了 Claude Code 那套纯终端交互节奏——手不离键盘、切目录即开工。Google 官方刚好也提供了独立的终端版 **Antigravity CLI**，命令简写为 `agy`。

安装是一条命令的事，按系统选对应脚本即可：

**macOS / Linux：**

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

**Windows（PowerShell）：**

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

装完新开一个终端窗口，切到项目目录敲 `agy` 就能启动。首次运行按屏幕提示完成 Google 账号授权，之后就会自动读取账号下的订阅权益。

如果是在自己完全信任的个人仓库里跑自动化流程、不想每条命令都手动点确认，也可以加上跳过权限提示的参数直接进交互界面：

```bash
agy --dangerously-skip-permissions
```

实测跑起来的状态如下：当前版本 `Antigravity CLI 1.5.20`，自动识别到了账号的 `Google AI Pro` 权益，默认挂上 `Gemini 4 Neon (High)`，直接就可以在终端里派活。

![Antigravity CLI 启动实测](img/09-agy-cli-launch.jpg)

## 五、和 Claude Code 放在一起对比

装完能跑只是第一步，对已经重度用惯 Claude Code 的人来说，最关心的是迁移成本有多高、两家到底差在哪。先用一张表把实际对比维度摊开：

| 对比维度 | Antigravity CLI（`agy`） | Claude Code（`claude`） |
| --- | --- | --- |
| 账号与计费 | 绑定 Google 账号，直接吃 Google AI Pro 权益 | 绑定 Anthropic 账号订阅或 API 按量计费 |
| 可选模型 | Gemini 4 系列为主，同时提供 Claude 等多模型入口 | 仅限 Anthropic 自家 Claude 系列模型 |
| 终端交互 | TUI 交互 + `/` 斜杠命令，支持 `--dangerously-skip-permissions` | TUI 交互 + `/` 斜杠命令，原生 `--dangerously-skip-permissions` |
| 项目规则文件 | `.agents/AGENTS.md` 或 `GEMINI.md` | `.claude/CLAUDE.md` |
| 技能与权限 | `.agents/skills.json` + `.agents/settings.json` | `.claude/skills/` + `.claude/settings.json` |
| 配套形态 | 桌面应用 + IDE + `agy` 终端三端权益互通 | 终端为主，配套 IDE 插件与桌面端 |

![Antigravity CLI 与 Claude Code 对比](img/10-agy-vs-claude-code.jpg)

实际切过来跑了几天，有三个最直接的体感：

**1. 终端肌肉记忆几乎不用重练**

两个工具的交互心智非常接近：都是进入仓库根目录启动，靠 `/plan`、`/compact`、`/permissions` 这类斜杠命令控节奏，连免确认启动的开关名 `--dangerously-skip-permissions` 都保持一致。从 Claude Code 切到 `agy`，十分钟之内就能进入正常干活的状态。

**2. 账号权益和多模型弹性是最大加分项**

Claude Code 的编码能力很稳，但重度使用下来 Anthropic 的订阅和额度成本不低。Antigravity 这边直接走 Google 账号体系，手里本来就有 Google AI Pro（尤其是还在学生优惠期内的账号），几乎零额外成本就能用上 Gemini 4 Neon，需要换口味时也不用另配一套工具链。

**3. 老仓库的规则和 Skills 不用复制两份**

这是迁移中最容易踩坑、也最容易做漂亮的地方。很多开发者已经在项目里沉淀了一堆 `.claude/CLAUDE.md` 写作/编码规则和 `.claude/skills/` 技能目录，如果切到 `agy` 重新拷贝维护一份，过两周两边就会漂移。

Antigravity 支持在 `.agents/AGENTS.md` 里通过文件内联语法直接引用既有规则，再用 `.agents/skills.json` 直接挂载原来的技能目录。最小配置只需要两个文件：

`.agents/AGENTS.md`：

```markdown
@[项目规则](../.claude/CLAUDE.md)
```

`.agents/skills.json`：

```json
{
  "entries": [
    {
      "path": ".claude/skills"
    }
  ]
}
```

这样一来，`.claude/` 依然是唯一的规则源，改一处，Claude Code 和 `agy` 两边同时生效，仓库里不留冗余副本。

## 六、踩坑备忘

1. **改区前先核对出口**：`ipleak.net` 里 IPv4 与 WebRTC 地区要一致，再按该地区填 Google 表单，通过率更稳
2. **留出审核等待时间**：关联地区表单不是秒过，通常要等半小时到一小时，以收到 Google 确认邮件为准再重登客户端
3. **关联地区和支付地址分开管**：`country-association-form` 管服务可用性，`pay.google.com` 管账单与税区，俄勒冈等免税州能省 7%~10% 消费税
4. **多 CLI 并存别拷贝规则**：如果已有 Claude Code 配置，用 `.agents/AGENTS.md` 内联引用加上 `.agents/skills.json` 挂载即可，免得后续双边维护打架

---

你第一次折腾 Google 账号改区或者上手 Antigravity 时，卡得最久的是哪一步？欢迎在评论区聊聊你的踩坑经历。

零基础玩转科技工具，后面继续拆真实跑通的 AI 工具与工程工作流。
