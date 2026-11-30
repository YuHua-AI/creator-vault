@[creator-vault 写作约定](../.claude/CLAUDE.md)

## Antigravity (AGY) 零侵入运行时适配

本仓库以 `.claude/` 为单一事实来源（Single Source of Truth），同时兼容 **Claude Code** 与 **Antigravity (AGY)**：

- **规则复用**：上方已通过 AGY 文件内联语法实时引入 `.claude/CLAUDE.md`，修改 `.claude/CLAUDE.md` 即可双端生效。
- **Skills 复用**：`.agents/skills.json` 直接挂载 `.claude/skills/` 下的全部 9 个技能（无拷贝、无符号链接），AGY 内可直接通过 `/<skill-name>` 调用或按任务语义自动触发。
- **角色等价**：`.claude/CLAUDE.md` 与各 `SKILL.md` 中提及的「Claude Code」「Claude」在 AGY 会话中均指代当前 Antigravity Agent；脚本仍按仓库相对路径 `.claude/skills/<name>/scripts/...` 执行。
- **工具映射（Claude Code → AGY）**：
  - `Read`（含读取 PDF 页码与图片）→ `read_file`（AGY 原生支持直接查看 `img/*.jpg` 完成帖图/插图视觉自检；涉及敏感信息的真实截图仍须人工脱敏确认）
  - `Bash` → `run_command`（注意当前系统环境：Windows 默认 PowerShell `pwsh`，macOS 的 `pbcopy` 在 Windows 对应 `Set-Clipboard` / `clip`）
  - `WebSearch` → `search_web`
  - `WebFetch` → 网页文章正文提取优先用 `defuddle` skill，API/RSS/JSON 抓取用 `run_command` 调 `curl` 或 `Invoke-WebRequest`（或 `search_web`）
- **跨平台路径**：规则与技能中出现的 macOS 路径（如 `/Users/yaohua/...`、`/Volumes/...`）及 `~/.config/gzh/env`，在 Windows 下按当前机器实际路径与 `$HOME` / `$env:USERPROFILE` 解析。
- **权限配置**：`.claude/settings.json` 仅供 Claude Code 读取；AGY 等价权限预设维护在 `.agents/settings.json`（用于 `agy --settings .agents/settings.json` 如无人值守/定时任务场景；交互式会话亦可通过 `/permissions` 配置 Project 作用域规则）。
