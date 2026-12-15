---
name: ai-agent-branch
description: 判断 AI 工作分支、选择父分支、创建或切换 Agent 分支时使用。
---

# ai-agent-branch

以包含本技能的 .agents 目录的父目录为规则包根目录。遵守根目录下的 AGENTS.md。下文的参考文件均相对于 .agents/references/。
1. 读 ai-agent-branch.md、windows/branch-strategy.md。用 git status -sb、git branch -avv 和 git remote -v 确认基线，输出时隐藏凭据。
2. 核对工具、Issue、分支保护和命名冲突。已有匹配分支优先复用。若切换会混入其他工作，先说明，禁止自动清理。
3. 展示父分支及目标名。按请求用 git switch -c <name> <base> 创建或 git switch <name> 切换，复核当前分支和 HEAD。