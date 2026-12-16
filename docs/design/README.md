# 从头写一个 WPF 控件库

## 文章

1. [先定一下规范](01-先定一下规范.md)

## 设计稿和演示

下载后用浏览器打开，几个页面可以直接互相跳转。

- [基础规范](html/foundations.html) · 字体、排版、间距、圆角、描边、阴影和明暗配色
- [Button](html/button.html) · 主按钮、次按钮、危险按钮
- [TextBox](html/textbox.html) · 正常、悬停、聚焦、禁用

[完整主题规范](html/hanayu-theme.html) · [设计讨论](https://chat.deepseek.com/share/s6gvea8z8e08f160y9)

## 后续控件演示

每个控件单独使用同名的 HTML 和 CSS 文件，复用 [theme.css](html/theme.css)。浅色放左边，深色放右边。先把各个状态并排摆出来，再放可以操作的控件。写 WPF 示例时沿用相同的文案、排列和状态，方便逐项对照。
