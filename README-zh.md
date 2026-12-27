[English](README.md) · [Español](README-es.md) · [简体中文](README-zh.md)

# Magpie Routing for DeepSeek Harness

**在 DeepSeek Harness 会话中实时查看本地 Magpie 网关的每一次路由决策。**

![Magpie Routing 实时演示](assets/demo.gif)

当 DeepSeek Harness 通过本地 [Magpie](https://github.com/yetone/magpie) 网关发送请求时，模型选择、故障转移、冷却休息和供应商配额通常都在后台默默发生。**Magpie Routing** 将整条路由路径直接带入当前 DSH 会话，让你一眼看清刚刚发生了什么。

## 核心亮点

- **实时洞察路由流向** — 直观看到请求的模型或分组如何从 DSH 流经 Magpie 到达最终命中的供应商和席位，并在会话顶栏胶囊中实时显示估算 `tok/s`。
- **第一时间发现故障转移与降速** — 无需离开对话即可查看每次尝试、重试、冷却（cooldown）以及切换原因（`moved`）。
- **上下文与配额一站查看** — 在同一个浮层中拆解 Prompt Token（系统、工具、历史、用户输入）并查看各供应商的配额窗口与余额。
- **零上下文切换** — 支持固定浮层（`S` / `M` / `L` 三档尺寸），截图分享前一键开启 **Mask** 隐藏敏感标签。

## 在 DSH 中看到的内容

- **会话顶栏胶囊**（右上角）：显示当前模型/分组、流式输出速率（`tok/s`）以及网关连接状态。
- **Stage 标签页**：`DSH → Magpie → 候选节点` 动态路由视图、最终命中的席位、回退/切换原因及处于冷却中的席位。
- **Context 标签页**：上下文窗口占用及按 Prompt 分区、主要工具和文件拆分的 Token 分布。
- **Requests 标签页**：按 **This session** 或 **All DSH** 筛选的近期路由记录，支持点击 **Replay** 回放路由过程。
- **Quotas 标签页**：各供应商配额窗口、剩余余额与重置倒计时。

## 安装

需要 **DeepSeek Harness 0.3.0-rc.4** 或更高版本。

在 DSH 中打开 **Plugins → Add plugin**，并选择一种来源：

- **npm**（推荐）：`@magnostud10/magpie-routing`
- **GitHub**（固定版本的 commit）：`git+https://github.com/MagnoStud10/magpie-routing#<commit-sha>`

npm 页面：[npmjs.com/package/@magnostud10/magpie-routing](https://www.npmjs.com/package/@magnostud10/magpie-routing)

## 快速开始

1. 确保本地 **Magpie** 网关正在运行（默认地址 `http://127.0.0.1:3425`）。
2. 在 **DeepSeek Harness** 中打开 **Plugins → Add plugin**，安装 `@magnostud10/magpie-routing`（或添加仓库/本地目录路径）。
3. 打开任意会话，点击右上角会话顶栏中的 **Magpie Routing** 胶囊即可展开浮层。

## 配置说明

Magpie Routing 默认连接 `http://127.0.0.1:3425`。如需指向其他网关地址，可使用以下任意方式：

- **DSH 配置中的插件选项**：
  ```yaml
  magpieBaseUrl: http://127.0.0.1:3425
  ```
- **环境变量**：
  ```bash
  DSH_MAGPIE_BASE_URL=http://127.0.0.1:3425
  ```

`magpieBaseUrl` 优先级高于 `DSH_MAGPIE_BASE_URL`。

## 工作原理

- 连接本地 Magpie 的 `/v1/magpie/route-events` SSE 流及 snapshot/trace/quotas/concurrency 接口，并向 DSH 前端暴露两个需认证的宿主只读路由（`/magpie-routing/state` 和 `/magpie-routing/events`）。
- 被动监听 DSH 会话与流式帧事件，用于估算实时输出速率并关联对话轮次。
- **纯只读**：仅观察路由状态，绝不修改请求、凭据或网关配置。
- **归属说明**：由于 Magpie 的 snapshot/trace 接口不包含 DSH 会话 ID，会话归属基于 `agent=dsh`、请求模型/分组与时间窗口进行匹配；当多个 DSH 会话并发使用同一模型/分组时为近似匹配。

## 兼容性

- **DeepSeek Harness**：`^0.3.0-rc.4 || ^0.4.0-rc.1`（已在 `0.3.0-rc.4` 和 `0.4.0-rc.1` 测试通过）
- **Magpie**：已在 `0.1.6661` 测试通过
- **操作系统**：Windows、macOS、Linux

## 许可与致谢

[MIT](LICENSE) — Copyright (c) 2026 MagnoStud10。

喜鹊剪影图标与飞鸟图形改编自 [yetone/magpie](https://github.com/yetone/magpie)（MIT 许可）。安全问题反馈流程请参阅 [SECURITY.md](SECURITY.md)。
