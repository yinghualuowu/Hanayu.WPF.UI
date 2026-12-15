---
name: git-merge-request
description: 在 GitHub 起草、创建或审查 Pull Request（PR/MR）时使用。
---

# git-merge-request

以包含本技能的 .agents 目录的父目录为规则包根目录。遵守根目录下的 AGENTS.md。下文的参考文件均相对于 .agents/references/。
1. 读 merge-request.md 和 ci-cd-admission.md。确认仓库与分支，检查 git log <base>..<head> 和 git diff <base>...<head>。
2. 审查时按规范报告发现和测试缺口。创建时先查已有 PR，按模板展示标题与正文。确认远端 head 已包含目标 SHA。
3. 仅明确授权后通过 GitHub 或 gh pr create 指定 base 和 head 创建，返回链接并核实检查状态。缺权限或远端分支时保留草稿，说明阻塞。不要自动推送、合并或发布评审。