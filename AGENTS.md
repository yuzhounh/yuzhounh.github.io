# Academic Homepage Original Workspace

- This is the only active Academic Homepage workspace: `D:\Archives\20251013 Github Pages`.
- The management hub is `D:\Archives\20260924 Multi-Repo Maintenance`. Read its `AGENTS.md` for shared rules and `PROJECT_WORKSPACE_MAPPING.md` for the current project index.
- Edit, test, build, and run Git commands here. Keep project-specific review records and deliverables here; do not create a second project copy in the hub.
- Snapshots belong under `D:\Archives\Backups` and require an explicit user request; do not overwrite existing snapshots.
- Netlify team `yuzhounh` deployments remain paused until 2026-10-21 15:00 Asia/Shanghai. General push/deploy requests do not override the hold.
- After the reset, submit to Netlify at most once per project/site in any rolling 7-day (168-hour) period; accumulate updates. Production, preview, automatic and failed remote submissions share the limit. Use [skip netlify] on ordinary GitHub pushes, and follow the hub AGENTS.md and review/netlify_deployments.md for history and next eligible time. Other platforms continue normally; do not create an automatic weekly task.

## Publications 与 Vibes 资源按钮尺寸（2026-12-28 用户确定）

所有尺寸均为含边框的 CSS 像素，宽 × 高。中英文、浅深色和桌面、移动端共用相同尺寸。

| 页面 | 按钮 | 尺寸 |
| --- | --- | --- |
| Publications 论文 | PDF、BibTeX、Code | 64 × 31 |
| Publications 论文 | Supplementary materials | 171 × 31 |
| Publications 专利 | PDF | 宽度随文字，高度 31 |
| Vibes | Code、Site、Release | 64 × 31 |
| Vibes | Extension | 80 × 31 |
| Vibes | Greasy Fork | 96 × 31 |

按钮文字居中，窄屏空间不足时整颗按钮换行。BibTeX 成功或失败反馈保持原尺寸。发布前核对两种语言的实际尺寸和窄屏显示。

## Vibes 卡片按钮（2026-12-28 用户确定）

- 所有项目都有 Code，固定排在第一位。仅有可访问站点的项目显示 Site，紧随 Code。Release、Greasy Fork 等其他入口随后排列。中英文、桌面和移动端顺序一致。
- Code 和 Site 沿用同一紧凑资源按钮样式，Site 不加蓝色实底或其他主按钮强调。保留卡片标题已有链接。
- 新增卡片、样式优化或无障碍调整时均保留以上约定。除非用户明确要求改变，不得调换顺序、加高按钮或突出 Site。发布前检查所有卡片。

## Publications DOI 与 BibTeX 维护规则

- 中英文主页共用同一份书目信息和呈现规则。新增或更新中英文期刊论文、会议论文、书籍章节、预印本等成果时，依据出版社、原文或注册机构核实该成果的 DOI。章节使用章节 DOI。
- 有 DOI 的条目都展示。无 DOI 或尚未核实的条目省略整行，不放占位符，不推测编号。
- 标题直达出版社、会议、预印本平台或数据库的成果页面，优先使用核实过的稳定直链，避免经 doi.org 中转。保留独立的 PDF、代码和补充材料入口。
- DOI 在出版信息与日期之间单列，使用和日期相同的字号、行高和间距。显示可选择的普通文本，不绑定点击、跳转、图标或复制操作。
- 每条论文（含无 DOI 的成果）在 PDF 后提供一个纯文字 BibTeX 按钮，资源顺序为 PDF、BibTeX、Code、Supplementary Materials。缺项省略，专利不套用。
- 每条引用在 index.html 对应 publication-item 的 script.bibtex-data 中以 UTF-8 保存，使用唯一且稳定的引用键。按原文核对题名、全体作者及顺序、出版年、卷期、页码或文章号和 DOI。中文条目保留中文姓名与出版当年的刊名。期刊使用 @article，会议使用 @inproceedings 并记录论文集，博士论文使用 @phdthesis 并记录学校，预印本使用 @misc 并注明平台、版本与链接。发表或更正时同步更新页面与引用。
- 点击 BibTeX 或用键盘激活直接复制该条完整记录，不请求外部服务，不跳转、弹窗或增加复制图标。按钮原位显示“已复制”或“复制失败”（英文 Copied 或 Failed），1.5 秒后恢复。保持尺寸、颜色与相邻按钮位置稳定。
- 发布前检查逐条引用可解析、引用键唯一、字段与页面一致，以及中英文、浅深色、窄屏换行、键盘操作、复制内容和成功与失败反馈。
- 预印本保留平台、版本和发布日期，版本链接与 DOI 分开维护。正式发表后合并为一条，以正式出版信息和 DOI 为主，在资源区保留 Preprint 链接，不重复计数。
