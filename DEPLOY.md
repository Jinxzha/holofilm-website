# HOLOFILM 网站 — 部署说明

这是一个基于 AstroWind 模板重建的**透明 LED 全息隐形屏**外贸网站（英文），
参考 muxwave.com 的产品与信息结构，视觉与文案全部重做：深色科技风、电光青蓝色系。

## 本地开发

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # 输出到 dist/
npm run preview   # 预览构建结果
```

## 页面结构

| 路径 | 内容 |
|------|------|
| `/` | 首页：Hero、实力数据、5大产品系列、技术优势、6大解决方案、项目案例、制造基地、客户、新闻、CTA |
| `/products` | 产品：A/M/P/F/S 五大系列 |
| `/solutions` | 解决方案：橱窗/栏杆/中庭/幕墙/展览/舞台 |
| `/cases` | 项目案例 |
| `/news` | 新闻与活动 |
| `/about` | 关于我们与制造基地 |
| `/contact` | 询价表单（mailto，无需后端） |
| `/privacy` | 隐私政策 |

## 关键内容位置

- 站点名称 / URL / SEO / 语言：**`src/config.yaml`**
- 配色：**`src/components/CustomStyles.astro`**
- Logo（HOLOFILM 图标+字标）：**`src/components/Logo.astro`**
- 首页：**`src/pages/index.astro`**；Hero 视觉：**`src/components/widgets/NeonHero.astro`**
- 内页通用页头：**`src/components/widgets/PageHero.astro`**
- 导航菜单 / 页脚：**`src/navigation.ts`**
- 产品 / 场景 / 案例图片：**`public/img/`**
- 社交分享图：**`src/assets/images/default.png`**

## 部署到 Altare（免费账号只有 1 个应用名额，务必改现有应用，不要删除重建）

1. 在 GitHub 新建一个**自己的**私有或公开仓库，例如 `HOLOFILM-website`。
2. 把本项目代码推到该仓库的 `main` 分支：
   ```bash
   git remote set-url origin https://github.com/<你的用户名>/HOLOFILM-website.git
   git add -A
   git commit -m "Build HOLOFILM transparent LED site"
   git push -u origin main
   ```
   > 注意：当前 `origin` 指向模板作者仓库 `arthelokyo/astrowind`，**必须先 set-url 成你自己的仓库**，否则会推错地方。
3. 打开 Altare 控制台 → jx-website 应用（ID `85ff2ef3-...`）→ 部署/源码设置。
4. 把源码改为连接刚建的 GitHub 仓库 `main` 分支。
5. 确认构建配置与模板一致（Altare 通常自动识别 Astro）：
   - 构建命令：`npm run build`
   - 输出目录：`dist`
   - 启动命令：`npx -y serve@14 dist -l tcp://0.0.0.0:$PORT`
6. 保存后等待自动重新部署，访问 `https://jx-website.go.altare.global/` 验证。
7. （可选）用剩余的免费域名槽绑定自定义域名，平台会自动签发 HTTPS 证书。

## 联系方式占位

站点邮箱目前是占位地址 `sales@HOLOFILM.example`（符合 skill 的 `.example` 约定）。
上线前请在以下文件替换成真实邮箱：
- `src/pages/contact.astro`（表单 action 与邮箱两处：`sales@HOLOFILM.example`）
- `src/navigation.ts`（页脚 socialLinks 邮箱）

真实品牌名、地址、电话也可在对应页面与 `src/config.yaml` 中替换。
