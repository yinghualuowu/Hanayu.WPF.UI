---
name: git-workflow
description: 规划或执行代码优化、跨分支开发、提交、PR、版本发布及回滚等多阶段 Git 工作流时使用。
---

# git-workflow

以包含本技能的 .agents 目录的父目录为规则包根目录。遵守根目录下的 AGENTS.md。下文的参考文件均相对于 .agents/references/。
1. 读 git-governance.md 和 windows/branch-strategy.md，确认目标仓库、Issue、基线和用户指定终点。
2. 按 AGENTS.md 的「代码风格、复用与清理」核对同模块写法和可复用实现。每轮优化先检查上轮差异，清理已确认失效的尝试。新增或修改代码时，按 AGENTS.md 的「代码生成与中文注释规范」识别关键位置，随实现补充或更新中文注释，保留已有有效注释。
3. 完成实现后按 AGENTS.md 的「交付前复核」检查最终差异并验证，即使本次不提交也要执行。按需依次使用同级 ai-agent-branch、git-commit、git-merge-request 的 SKILL.md。各阶段单独核对授权。若明确要求推送，单独确认远端与目标引用，只推送指定分支。
4. 发布或回滚读 version-management.md 和 ci-cd-admission.md，核对审批、制品、版本和恢复方案。执行后报告 SHA、PR、版本、验证证据和未完成步骤。