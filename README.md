# 理爱玩 · 网页游戏分享站（GitHub 托管版）

「理爱玩」网页游戏分享站，已从小红书视频里提到的原站（WorkBuddy 云端托管）**移植成完全由本仓库托管的静态站**：不依赖任何第三方云服务，游戏数据就在本仓库的 `data/games.json` 里，站内管理后台直接用 GitHub 仓库提交改动。

- **在线地址**：https://wwsunshine.github.io/liaiwan/
- **上游原站**：https://wanhuier.app.workbuddy.host/?sharecode=BJA3S2AJA4 （原视频里用的入口是 `tinyurl.com/liaiwan2026`）

## 目录结构

```
liaiwan/
├── index.html             # 首页（页面骨架 + 全部文案）
├── apple.css              # 全部样式
├── app.js                 # 逻辑：读 data/games.json、投稿、管理后台
├── manifest.webmanifest   # PWA 清单
├── assets/icon.svg        # PWA 图标
├── data/games.json        # ★ 全部游戏数据（站长直接改这里）
├── .nojekyll              # 让 GitHub Pages 原样发布静态文件
└── README.md
```

## 和原站的差别（为什么改了这些）

| 项目 | 原站 | 本仓库 |
| --- | --- | --- |
| 数据来源 | WorkBuddy 云数据库（`games` 表） | `data/games.json`（仓库内文件） |
| 访问门槛 | 必须带 `?sharecode=…`，否则 403「链接不完整」 | GitHub Pages 直接打开，无门槛 |
| 投稿 | 网页表单直接写入云数据库并立刻上架 | 表单填完后打开 GitHub Issue 投稿页，站长审核后写入 `games.json` |
| 管理后台 | 输入原站管理员密码，RPC 改云端数据库 | 输入 **GitHub 管理令牌**，通过 GitHub API 直接提交 `games.json` |
| 字体 | 预加载了 `SmileySans-Oblique.woff2`（但 CSS 里并未使用） | 已去掉该 1.15 MB 的无用预加载，提速 |
| 外链 SDK | 加载 `cdn.jsdelivr.net` 上的 WorkBuddy 云 SDK | 已移除，页面零外部依赖 |

游戏内容：原站 6 款上架游戏（名称、介绍、链接、配色、排序时间）与原站一一对应；另收录站长书签整理的 8 个车机好玩网页（爱玩空间、理想消消乐、雪团奇袭、星愿圣诞树、冬夜、圣诞树 · 九款冬日风景、星河粒子圣诞树、高速省钱比价，id 16–23），以及 2 个新找到的车机游戏（车机捏捏乐、一刀爆汁，id 24–25）。其中「理想车主工具箱」和「爱玩空间」属于工具/资源平台，已归入「平台」分类（`category: "platform"`）。2026-12-28 又收录理想车主自制游戏合集「小游戏游乐场」（id 34，归入「平台」分类）与张 Ong 人制作的卡通飞行射击《王牌同学 · 云端突击队》（id 35）。页面视觉、交互逻辑（搜索、筛选、复制链接、分享、弹窗）保持原样。

## 站长管理手册

### 方式一：网页里的「管理后台」（推荐）

1. 用**你自己的 GitHub 账号**生成一个 Fine-grained token：
   - GitHub 右上角头像 → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
   - **Repository access** 选 **Only select repositories** → 只勾 `wwsunshine/liaiwan`
   - **Permissions** → **Repository permissions** → **Contents** 设为 **Read and write**
   - 点 **Generate token**，复制 `github_pat_…` 开头的令牌
2. 打开站点 https://wwsunshine.github.io/liaiwan/ ，滚到页面最底部点 **管理后台**，粘贴令牌，点「进入管理后台」。
3. 登录后可以看到全部游戏：**下架 / 重新上架 / 删除**。每一步操作都会以你的名义直接提交一次 `data/games.json` 改动到 `main` 分支。
4. 令牌只保存在当前页面内存里，关闭弹窗/刷新即失效，不会写进浏览器存储。想作废令牌：GitHub → Settings → Developer settings → Fine-grained tokens → 该令牌 → **Revoke**。

> 注意：改动提交后，GitHub Pages 的 CDN 有缓存，通常 1～10 分钟全站生效；本地打开后台会立刻看到界面变化。

### 方式二：直接改仓库文件

在 GitHub 网页打开 [`data/games.json`](data/games.json) 点右上角铅笔编辑，改完 **Commit changes** 即可；也可以在本地改完 `git push`。

#### 字段说明

| 字段 | 说明 | 示例 |
| --- | --- | --- |
| `id` | 数字，唯一；新增时用现有最大 id + 1 | `16` |
| `name` | 游戏名称，最多 20 字 | `小恐龙快跑` |
| `intro` | 一句介绍，最多 100 字 | `躲开障碍物，跑得越远越好。` |
| `url` | 游戏网址，http/https | `https://example.com/game` |
| `big_screen` | 是否支持大连屏，`true` / `false` | `true` |
| `category` | 分类：`platform` 归入「平台」（工具站/资源合集站），留空或省略归为普通游戏 | `platform` |
| `icon` | 图标样式，目前统一用 `generic` | `generic` |
| `tone` | 卡片配色：`tone-peach` `tone-blue` `tone-lime` `tone-yellow` `tone-sky` `tone-pink` | `tone-peach` |
| `source` | `user`（投稿，14 天内带「新上架」角标）或 `seed`（示例） | `user` |
| `status` | `published` 上架 / `hidden` 下架（下架后游戏厅不展示） | `published` |
| `created_at` | ISO 时间，决定排序（越新越靠前） | `2026-12-27T12:00:00+08:00` |

#### 新增一款游戏

在数组里加一条（整段复制后改内容即可），提交后自动出现在游戏厅：

```json
{
  "id": 16,
  "name": "小恐龙快跑",
  "intro": "躲开障碍物，跑得越远越好。",
  "url": "https://example.com/game",
  "big_screen": true,
  "icon": "generic",
  "tone": "tone-peach",
  "source": "user",
  "status": "published",
  "created_at": "2026-12-27T12:00:00+08:00"
}
```

#### 下架 / 删除

- 临时下架：把该条的 `status` 改成 `"hidden"`（记录保留，改回 `"published"` 即重新上架）。
- 永久删除：删掉整条记录（不可恢复）。
- 不想动文件也可以直接在网页「管理后台」里点按钮，效果一样。

### 方式三：审核网友投稿

网友在页面点「投稿我的游戏」填完三项点「提交投稿」，会在本仓库的 **Issues** 里新建一条 `[投稿] 游戏名` 的 Issue（模板见 Issue 正文）。确认没问题后，把内容按上面的格式写进 `data/games.json`，再关闭 Issue 即可。

## 本地预览

`index.html` 里的数据是用 `fetch('data/games.json')` 读的，直接双击 `file://` 打开会被浏览器拦截，请用本地服务器：

```bash
cd liaiwan
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 部署

- 站点由 **GitHub Pages** 从 `main` 分支根目录发布（仓库 Settings → Pages 里可查看）。
- 推送到 `main` 后自动构建发布，无需 Actions。
- 如果以后买了自己域名：仓库 Settings → Pages → Custom domain 填域名并配置 CNAME 即可（同时更新 `app.js` 里的 `SITE_URL` 与 `data/games.json` 的 `url` 指向）。

## 来源说明

- 页面设计、文案、游戏数据来自「理爱玩 · 网页游戏分享站」原站，本站为其 GitHub Pages 镜像。
- 游戏链接均由投稿者提供，点击后会跳转到第三方网站。

## 平台分类与手柄连接说明（2026-12-27 新增）

- 「平台」分类（`category: "platform"`）现有 11 个站点：理想车主工具箱、爱玩空间、小游戏游乐场（游戏大厅 https://game.divis.vip/ ，已镜像加速：https://wwsunshine.github.io/ligames-playground/ ），以及从小红书笔记《免费街机游戏网址大全》收录的 8 个怀旧街机/模拟器站（畅玩空间、小霸王其乐无穷、ClassicJoy、WePlayRetro、OldGame 老游戏在线、Return8090、ClassicEmu、Rec0m88，id 26–33）。
- 页面新增「手柄怎么连」入口：游戏厅工具栏右侧的按钮 + 游戏列表上方的提示条（点 × 可关闭并记住）。点开是手柄 3 步连接说明、Select+Start 重置配对和 P 档安全提示。
