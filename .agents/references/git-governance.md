# 历史保护与审计

修改既有提交前检查 git status、git branch -vv、git log --oneline --decorate -10 和远端包含关系。远端信息过期或无法确认共享状态时按共享处理。共享历史优先新增 revert 提交和 PR，不自主改写历史。
本地 amend、rebase、reset 等先说明受影响提交和恢复方法，获明确授权后记录原 HEAD 并建立恢复引用。不得覆盖未保存工作、绕过 Hook 或分支保护。作者、审核者和发布者按项目权限分工，禁止代签或自批。记录 Issue、PR、提交 SHA、检查结果及发布版本。