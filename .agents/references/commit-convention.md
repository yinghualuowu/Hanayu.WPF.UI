# 提交说明

项目强制规范和 Hook 优先，其次用户指定，默认使用方括号风格。默认中文，使用动词说明具体效果。下面是本包默认类型，项目有正式列表时同步调整校验。
feat 功能、fix 修复、docs 文档、style 纯格式、refactor 重构、perf 性能、test 测试、build 构建或依赖、ci 持续集成、chore 日常维护、revert 回退。

## 方括号风格
[feat] 新增用户注册功能
[feat] #10001 新增用户注册功能

普通提交缺编号直接省略，不追问、不填 #0。Agent 直改父分支必须包含真实 Issue 编号。
## 约定式风格
feat(auth): #123 支持邮箱注册
fix: #124 修复空用户名校验
refactor(api)!: #125 移除已弃用的接口

scope 为空时省略括号，仅破坏性变更使用 !，正文说明迁移方法。描述最多 50 个字符。feat 关联功能 Issue，fix 关联缺陷，revert 优先关联原 Issue。仅确无关联 Issue 的纯文档、格式、测试和日常维护允许 #0，正文说明原因。直改父分支无此例外。缺必需编号时询问，禁止编造或降级。
#数字 指当前 GitHub 仓库的 Issue，核对仓库、类型及内容，不用 PR 号替代。跨仓库在正文写 owner/repo#123，不能冒充本仓库编号。无法核实时说明并请用户确认。

## 首行正则
对单行区分大小写全文匹配，依次为方括号风格和约定式风格。另行核对编号语义和描述首尾无空白。
```regex
^\[(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)\] (?:#[1-9][0-9]* )?(?!#)\S.*$
^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(?:\([\w./-]+\))?!?: #(?:0|[1-9][0-9]*) (?!#)\S.{0,49}$
```

## AI Git Trailer
当且仅当 Agent 直接写入、生成、修改或重构的代码或配置最终保留在本次提交中时添加。仅咨询、审查、纯文档、已撤销生成内容或纯人工变更均省略。按实际贡献判断，不凭分支名推断。正文末尾留一空行，无正文则在标题后留一空行。以下以 Codex 为例，工具取 ai-agent-branch.md 中实际值。
```text
AI-Generated: true
AI-Tool: codex
AI-Mode: agent
```