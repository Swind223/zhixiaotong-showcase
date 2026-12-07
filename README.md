# 智校通 · 项目展示站

智校通是一款面向校园场景的 Android 应用。本仓库是独立的项目展示站，采用 Vue 3 + Vite 构建，以站酷式作品集叙事呈现项目封面、介绍、功能框架、视频预留、界面概念、技术信息与汇报资料。

> 当前为第一阶段基础版本。真实 APP 截图、演示视频与正式 PPT 尚未提供，页面中对应区域均明确标注为占位，不使用虚构素材。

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
- [ ] 项目背景与真实文案
- [ ] 真实 APP 截图
- [ ] 演示视频
- [ ] 正式 PPT

## 设计说明

视觉体系：浅灰、暖白、蓝紫。

界面展示区域为**版式概念占位**，不是智校通真实运行截图。视频和 PPT 区域仅作预留，不包含虚构内容。
