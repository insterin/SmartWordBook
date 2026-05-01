# 部署到 Vercel（一步到位）

下面说明如何把 `SmartWordBook` 部署到 Vercel，并设置必要的环境变量（包括 Vercel Postgres）。

1. 在 GitHub 新建仓库并将项目推送到仓库。
2. 登录 Vercel，选择 "Import Project" -> 从 Git 仓库导入该仓库。
3. 在 Vercel 项目设置 -> Environment Variables，添加以下变量：
   - `DATABASE_URL`：Postgres 连接字符串（Vercel Postgres 提供），例如 `postgresql://user:pass@host:5432/dbname`。
   - `MIMO_TOKEN`：你的 MiMo API Token（用于生成释义与例句）。

4. 可选：若不想使用 Postgres，可忽略 `DATABASE_URL`，应用将在运行时把单词保存在项目目录的 `.data/words.json`（仅适合个人开发/演示，不建议生产使用）。

5. 构建设置：Vercel 会自动使用 `@vercel/next` 构建 Next.js 应用。确保 `vercel.json` 在仓库根目录。

6. 部署完成后，在 Vercel 控制台设置 `MIMO_TOKEN`（Environment Variables），并（如果需要）配置 Vercel Postgres，然后触发 Redeploy。

测试部署后，访问主站点并尝试上传图片进行 OCR、进入阅读页并标记生词，单词会被保存到 Postgres（或本地文件）并可在单词本/复习页面使用。

常见故障排查：
- 如果 MiMo 返回 401，请确认 `MIMO_TOKEN` 已设置且正确。
- 如果 `DATABASE_URL` 设置后出现连接错误，确认 Vercel Postgres 的连接字符串、IP/网络策略和数据库已创建表（可在部署后在项目中运行 `npm run init-db`）。
