# NAS 专题 · 分发登记

**零副本原则**：文章文件夹（article.md + img/）即归档产物，目录级只放登记（footer、links、操作手册），不复制内容。

## 结构

```
published/nas/
├── README.md            # 本手册
├── footer.md            # 统一尾部模板（站外分发红线：无公众号/微信引流）
├── links.json           # 注册表：collection「NAS」+ 公众号名 + 各平台已发 URL
└── <各篇文章文件夹>/      # article.md + img/ + img-src/
```

## 推稿（脚本全自动，串行：公众号 → CSDN → 知乎）

```bash
node .claude/skills/write-article/scripts/push-draft.js <文章文件夹>                 # 公众号
node .claude/skills/write-article/scripts/push-platform-draft.js <文章文件夹> --platform csdn --save-draft
node .claude/skills/write-article/scripts/push-platform-draft.js <文章文件夹> --platform zh --save-draft
```

文章 frontmatter 必带 `collection: NAS`（footer/注册表按它定位）。发布后 URL 由人工登记 `links.json` 对应平台键；未登记时容忍占位残留，不阻塞。

## 文风

NAS 家庭自建系列：亲历实测、第一人称，实例取材自 `nas-ops` 真实运维库，脱敏红线与写作细则见 `.claude/skills/write-article/references/writing-rules.md`。
