---
name: git-commit
description: 用户要求生成提交信息、检查待提交改动或执行 Git 提交时使用，支持方括号风格和约定式风格，按需添加 AI Trailer。
---

# git-commit

以包含本技能的 .agents 目录的父目录为规则包根目录。遵守根目录下的 AGENTS.md。下文的参考文件均相对于 .agents/references/。
1. 读 commit-convention.md、ai-agent-branch.md。修改历史先读 git-governance.md。检查当前分支、项目规则及 commit-msg Hook。
2. 运行 git status、git diff、git diff --cached，另查拟纳入的未跟踪文件。排除无关内容、密钥、凭据、个人数据和构建产物。按目的拆分原子提交。
3. 有代码变更时，按 AGENTS.md 的「交付前复核」检查拟提交内容，确认风格一致、复用合理、新增实现必要且无失效代码。暂存后核对实际提交范围与已验证内容是否一致，有差异时补做相关验证。对照 AGENTS.md 的「代码生成与中文注释规范」检查待提交的代码差异。关键位置缺少中文注释、注释与实现不符或有效注释被误删时，先指出具体位置，修正并复核后再提交。核对自测。核心功能、公共底层、生产或重大版本改动读 ci-cd-admission.md，完成充分自测和专项验证。未满足必要验证时说明阻塞。
4. 按规范选择格式及类型，核对 Issue 和父分支例外，用对应正则校验首行。逐项判断最终保留的 AI 贡献，按规则生成 Trailer。
5. 先展示拟提交文件、标题、正文、Trailer（没有时注明）和验证结果。仅准备说明时保持索引不变。用户已明确要求提交时只暂存目标文件或片段，复核暂存差异；混入其他工作且无法隔离时暂停，保留用户索引。
6. 仅在授权范围内执行 git commit，失败时报告 Hook 原因。成功后用 git log -1 和 git status 核对并报告 SHA。绝不 Push。