# Academic Humanizer for DeepSeek Harness

[English](README.md) | 中文

用学习过 63,000 多篇已发表论文的学术 AI，以及只用你自己的论文训练的文风模型，改写你的论文。本插件把 DeepSeek Harness（DSH）连接到你的 Academic Humanizer 账号。

- **属于你自己的文风模型。** 在网站上传 1–10 篇你写的论文，只需一次。Style Training 会据此训练你的个人模型，之后在任何会话中说“用我的文风”即可，无需再粘贴范文。你的论文只用于训练你的模型。
- **核对引用与数字。** 由独立程序将每个改写后的句子与原句比对。只要引用、数字或你指定的术语有变化，该句就恢复为你的原文。
- **直接在文件中改写。** Word（.docx）或 Hangul（.hwpx）文件的正文段落原位改写，标题、表格、公式和格式保持不变。
- **逐句重写。** 指出想修改的句子，即可结合全文语境重新改写。

改写支持：英语、韩语、日语、中文、德语、法语、西班牙语、葡萄牙语、意大利语。Style Training 可学习英语、韩语、日语、西班牙语、法语或俄语论文。

## 安装

```sh
dsh plugin --profile web add github:CODECRAIN-LLC/dsh-academic-humanizer
```

按 DSH 0.3.0-rc.3 的插件格式编写，适用于 Web 和 Desktop profile。插件没有依赖，也没有安装脚本，只注册一个名为 `humanizer` 的 MCP 服务器：`https://academichumanizer.ai/mcp`（Streamable HTTP，OAuth），工具名显示为 `mcp__humanizer__*`。

## 连接账号

打开**插件**页，选择 **Academic Humanizer**，点击**连接 Academic Humanizer**，在浏览器中登录（或注册）并同意连接。

改写使用你 Academic Humanizer 账号中的点数：每 3,000 个字符 1 点，注册即送 10 点。如需断开，请在 Academic Humanizer 的 Settings → Connected AI apps 中点击 Disconnect。

## 试一试

```text
用我的文风改写这段草稿，并保留“双重差分”不变：……
给我一个上传链接，用我的文风改写论文章节（Word 文件）。
把刚才结果的前两句再改写一次。
我的 Academic Humanizer 文风模型训练好了吗？
```

## 链接

- 使用指南：https://academichumanizer.ai/connect?utm_source=deepseek_harness&utm_medium=listing&utm_campaign=mcp_launch
- 隐私政策：https://academichumanizer.ai/privacy-policy
- 使用条款：https://academichumanizer.ai/terms-of-use

由 tlooto 开发，与 DeepSeek 无隶属关系。
