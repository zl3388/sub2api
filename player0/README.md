# player0

独立中文静态站。使用 Node.js 26 和 npm，在本目录运行以下命令。

```sh
npm ci
npm run dev
```

检查并在普通静态服务器上预览。

```sh
npm run lint
npm run typecheck
npm run build
python -m http.server 4173 --bind 127.0.0.1 --directory out
```

访问 http://127.0.0.1:4173/ 。发布时只复制 `out/` 的内容到域名根目录，启用目录索引 index.html，并用 404.html 处理不存在的地址。无需 Node 服务。直接刷新 /games/ 和 /notes/jump/ 可检查路由。

- `app/site.ts` 集中维护合集入口 gamesUrl 和手记。获得真实合集地址后只改 gamesUrl，再重新构建。原有 /games/ 仍保留本站技术小样。
- 添加文章时使用唯一英文 slug，填写分类、标题、摘要和段落，对应封面样式在 app/style.css。首页与关于我在 app/page.tsx。
- 跳跃曲线和关卡在 app/jump.tsx。public 下的像素图为本站原创，dusk 与 valley 尺寸一致。修改物理参数后同步校对手记中的数值。
