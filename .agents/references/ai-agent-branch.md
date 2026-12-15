# AI 工作分支

优先使用仓库约定。从确认的父分支创建 AI 工作分支，名称各部分用短横线（-）分隔，不使用斜杠（/）。有 Issue 时用 ai-<tool>-<issue>-<slug>，例如 ai-codex-123-email-login。无 Issue 时用 ai-<tool>-<slug>，例如 ai-codex-email-login。slug 用小写英文短横线。工具默认枚举 codex、claude、copilot、cursor、gemini。其他工具先确认正式标识。Trailer 与 AI 分支工具名必须一致，冲突时核实来源并调整工作分支方案，不伪造归属。
父分支指本任务拟合入的基线。默认隔离开发，直改父分支须用户明确指定、项目允许且提供真实 GitHub Issue。受保护分支走 PR。