// 两个规范页共用一份名称表，色块和 HEX 均取自实际主题，避免改色后示例失效。
const colors = [
  ["text-primary", "Text.Primary", "正文"],
  ["text-heading", "Text.Heading", "标题"],
  ["text-secondary", "Text.Secondary", "次要正文"],
  ["text-muted", "Text.Muted", "辅助说明"],
  ["text-placeholder", "Text.Placeholder", "输入提示"],
  ["text-link", "Text.Link", "链接"],
  ["text-link-hover", "Text.Link.Hover", "链接悬停"],
  ["text-onprimary", "Text.OnPrimary", "主按钮文字"],
  ["brand-primary", "Brand.Primary", "主色"],
  ["brand-hover", "Brand.Hover", "悬停"],
  ["brand-pressed", "Brand.Pressed", "按下"],
  ["brand-subtle", "Brand.Subtle", "浅强调"],
  ["brand-disabled-bg", "Brand.Disabled.Background", "主按钮禁用底色"],
  ["brand-disabled-text", "Brand.Disabled.Text", "主按钮禁用文字"],
  ["brand-border", "Brand.Border", "强调边框"],
  ["bg-outer", "Background.Outer", "窗口"],
  ["bg-canvas", "Background.Canvas", "画布"],
  ["bg-surface", "Background.Surface", "内容容器"],
  ["bg-header", "Background.Header", "表头"],
  ["bg-elevated", "Background.Elevated", "浮层"],
  ["bg-hover", "Background.Hover", "悬停"],
  ["bg-pressed", "Background.Pressed", "按下"],
  ["bg-selected", "Background.Selected", "选中"],
  ["bg-selected-hover", "Background.Selected.Hover", "选中时悬停"],
  ["bg-readonly", "Background.ReadOnly", "只读"],
  ["bg-info", "Background.Info", "信息底色"],
  ["bg-warning", "Background.Warning", "警告底色"],
  ["border-default", "Border.Default", "常规边框"],
  ["border-subtle", "Border.Subtle", "分隔线"],
  ["border-strong", "Border.Strong", "强调边框"],
  ["border-input", "Border.Input", "输入框"],
  ["border-input-hover", "Border.Input.Hover", "输入框悬停"],
  ["state-danger", "State.Danger", "危险操作"],
  ["state-danger-hover", "State.Danger.Hover", "危险操作悬停"],
  ["state-danger-pressed", "State.Danger.Pressed", "危险操作按下"],
  ["state-danger-disabled-bg", "State.Danger.Disabled.Background", "危险按钮禁用底色"],
  ["state-danger-disabled-text", "State.Danger.Disabled.Text", "危险按钮禁用文字"],
  ["state-on-danger", "State.OnDanger", "危险按钮文字"],
  ["state-error-text", "State.Error.Text", "错误文字"],
  ["state-error-bg", "State.Error.Background", "错误底色"],
  ["state-success", "State.Success", "成功标记"],
  ["state-success-text", "State.Success.Text", "成功文字"],
  ["state-success-bg", "State.Success.Background", "成功底色"],
  ["state-warning", "State.Warning", "警告标记"],
  ["state-warning-text", "State.Warning.Text", "警告文字"],
  ["state-info-text", "State.Info.Text", "信息文字"],
  ["state-disabled-bg", "State.Disabled.Background", "禁用底色"],
  ["state-disabled-text", "State.Disabled.Text", "禁用文字"],
  ["selection-background", "Selection.Background", "文本选区"],
  ["selection-foreground", "Selection.Foreground", "选区文字"],
  ["focus-outline", "Focus.Outline", "键盘焦点"],
];
const labels = {
  Text: "文字",
  Brand: "品牌",
  Background: "背景",
  Border: "边框",
  State: "状态",
  Selection: "文本选择",
  Focus: "焦点",
};
const palette = document.querySelector("#colors");
const themes = ["light", "dark"].map((name) => getComputedStyle(document.querySelector(".theme-" + name)));
let group;
for (const [variable, key, description] of colors) {
  const category = key.split(".")[0];
  if (group?.id !== category) {
    group = document.createElement("div");
    group.id = category;
    group.className = "group";
    group.innerHTML = "<h3>" + labels[category] + "</h3><span>浅色</span><span>深色</span>";
    palette.append(group);
  }
  const row = document.createElement("div");
  row.className = "token";
  row.innerHTML = '<span class="name"><b>' + key + "</b><span>" + description + "</span></span>";
  for (const theme of themes) {
    const hex = theme
      .getPropertyValue("--" + variable)
      .trim()
      .toUpperCase();
    const cell = document.createElement("code");
    cell.innerHTML = '<span class="chip"></span>' + hex;
    cell.firstElementChild.style.backgroundColor = hex;
    row.append(cell);
  }
  group.append(row);
}
