# Academic Humanizer for DeepSeek Harness

English | [中文](README.zh.md)

Rewrite your paper with an academic AI trained on more than 63,000 published papers, and a style model trained only on
yours. This plugin connects DeepSeek Harness (DSH) to your Academic Humanizer account.

- **A style model of your own.** Upload 1–10 papers you wrote, once, on the website. Style Training trains a personal
  model on them, and "my style" then works in every session with nothing to paste. Your papers train only your model.
- **Citations and numbers checked.** A separate program compares every rewritten sentence with the original. If a
  citation, a number or a term you listed changed, that sentence is put back as you wrote it.
- **Works inside your file.** Body paragraphs of a Word (.docx) or Hangul (.hwpx) file are rewritten in place. Headings,
  tables, equations and formatting stay as they are.
- **Rework any sentence.** Name the sentences you want changed and they are rewritten in the context of the whole text.

Languages: English, Korean, Japanese, Chinese, German, French, Spanish, Portuguese and Italian. Style Training learns
from papers in English, Korean, Japanese, Spanish, French or Russian.

## Install

```sh
dsh plugin --profile web add github:CODECRAIN-LLC/dsh-academic-humanizer
```

Written for the plugin format of DSH 0.3.0-rc.3, Web and Desktop profiles. The plugin has no dependencies and no install
script. It registers one MCP server, `https://academichumanizer.ai/mcp` (Streamable HTTP, OAuth), under the name
`humanizer`, so its tools appear as `mcp__humanizer__*`.

## Connect your account

Open **Plugins**, select **Academic Humanizer** and choose **Connect Academic Humanizer**. Sign in (or create an account)
in the browser window and approve the connection.

Runs use the credits of your Academic Humanizer account: 1 credit per 3,000 characters, and 10 credits when you sign up.
To end access, open Academic Humanizer → Settings → Connected AI apps → Disconnect.

## Try it

```text
Rewrite this paragraph of my draft in my style, and keep "difference-in-differences" unchanged: ...
Give me an upload link to rewrite my thesis chapter (Word file) in my style.
In that result, rework the first two sentences again.
Is my Academic Humanizer writing style ready?
```

## Links

- Guide: https://academichumanizer.ai/connect?utm_source=deepseek_harness&utm_medium=listing&utm_campaign=mcp_launch
- Style Training: https://academichumanizer.ai/style-training
- Privacy policy: https://academichumanizer.ai/privacy-policy
- Terms of use: https://academichumanizer.ai/terms-of-use

Made by tlooto. Not affiliated with DeepSeek.
