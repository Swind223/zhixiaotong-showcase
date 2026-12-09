# 智校通 · 项目展示站

智校通是一款面向校园场景的 Android 应用。本仓库是独立的项目展示站，采用 Vue 3 + Vite 构建，以站酷式作品集叙事呈现项目封面、介绍、功能框架、真实界面、演示视频、技术信息与汇报资料。

> 已接入 6 张真实应用截图与《从早课到自习》正式演示视频。项目背景文案与正式 PPT 仍待补充，未完成区域均保持明确标注。

## 正式地址

- 展示站：https://swind223.github.io/zhixiaotong-showcase/
- 仓库：https://github.com/Swind223/zhixiaotong-showcase
- 二维码：`deliverables/qr/zhixiaotong-showcase-qr.png` / `.svg`

二维码目标与上述正式地址完全一致，已在生成前验证网站公开可访问。

## 本地开发

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动安装依赖、构建并部署到 GitHub Pages。

Vite 的 `base` 固定为 `/zhixiaotong-showcase/`，与 GitHub Pages 项目路径一致。

## 内容状态

- [x] 展示站基础结构
- [x] 桌面端 / 移动端适配
- [x] GitHub Pages 自动部署
- [x] 正式二维码（PNG / SVG，已通过机器解码验证）
- [x] 真实 APP 截图（6 个界面 + 大图查看）
- [x] 演示视频（《从早课到自习》，01:50）
- [x] 技术档案（3 页：应用架构 / 智能链路 / 工程交付）
- [ ] 项目背景与真实文案
- [ ] 正式 PPT

## 技术档案

`src/components/TechDossier.vue` 提供三页长技术档案：

1. `05.1` 应用架构：uni-app + Vue 3、单向数据流、域快照、持久化恢复与返回栈。
2. `05.2` 智能链路：Express 5 + TypeScript、SQLite 迁移、FTS5/BM25 检索、RAG、引用校验与地图服务。
3. `05.3` 工程交付：HBuilderX 与 Android 构建、服务端运行拓扑、自动化测试、GitHub Pages 交付与安全边界。

移动端与桌面端均采用三页分页切换，只显示当前技术页；页内目录会在滚动时吸顶，可直接切换 `05.1 / 05.2 / 05.3`。

技术内容依据项目工程与验收文档整理；不公开密钥、证书、服务器地址与运行环境配置。

## 媒体素材

- 演示视频：`src/assets/media/video/zhixiaotong-campus-day.mp4`（1920 × 1080，H.264 / AAC，01:50）
- 视频封面：`src/assets/media/video/zhixiaotong-campus-day-poster.webp`
- 界面截图：`src/assets/media/screens/` 下的 6 张 WebP，均为 Android 应用真实运行界面
- 视频内章节可跳转：00:18 / 00:45 / 00:55 / 01:17

## 设计说明

视觉体系：浅灰、暖白、蓝紫。

界面展示区使用智校通真实运行截图，并支持查看大图；演示视频使用正式剪辑版本。PPT 区域仍为明确标注的预留内容，不包含虚构页面。
