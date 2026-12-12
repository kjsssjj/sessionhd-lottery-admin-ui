# sessionhd-lottery-admin-ui（抽奖系统 · 后台 UI 分仓 B）

含 `output/admin/` 的 SPA 构建与 OSS 镜像（不含 cdn-static / cdn-res，二者在 C/D/E 仓）。

## 拼装
把本仓 `output/admin/*` 拷到 `sessionhd-lottery` 源码仓的 `output/admin/`；
再把 `admin-static` 仓的 `cdn-static`、`admin-res-a/b` 仓的 `cdn-res` 合并进 `output/admin/`。
