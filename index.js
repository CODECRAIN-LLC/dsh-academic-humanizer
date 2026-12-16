// Connects DeepSeek Harness to the Academic Humanizer MCP server and shows its sign-in on the Plugins page.
export const name = 'academic-humanizer'
export const inject = ['mcpManager']

const SERVER = 'humanizer'

const copy = {
  title: { en: 'Academic Humanizer account', zh: 'Academic Humanizer 账号' },
  connect: { en: 'Connect Academic Humanizer', zh: '连接 Academic Humanizer' },
  activation: {
    title: { en: 'Connect your Academic Humanizer account', zh: '连接你的 Academic Humanizer 账号' },
    body: {
      en: 'Sign in once to rewrite drafts and Word files in your own writing style.',
      zh: '登录一次，即可用你自己的文风改写论文草稿和 Word 文件。',
    },
  },
  detail: {
    disconnected: { en: 'Not connected to Academic Humanizer.', zh: '尚未连接 Academic Humanizer。' },
    waitingBrowser: { en: 'Finish signing in to Academic Humanizer in your browser.', zh: '请在浏览器中完成 Academic Humanizer 登录。' },
    authorizing: { en: 'Connecting your Academic Humanizer account.', zh: '正在连接你的 Academic Humanizer 账号。' },
    connecting: { en: 'Connecting to Academic Humanizer.', zh: '正在连接 Academic Humanizer。' },
    connected: { en: 'Connected. Runs use the credits of your Academic Humanizer account.', zh: '已连接。改写会使用你 Academic Humanizer 账号中的点数。' },
    rejected: { en: 'Academic Humanizer no longer accepts this sign-in. Connect again.', zh: '此次登录已失效，请重新连接 Academic Humanizer。' },
    scope: { en: 'Academic Humanizer needs another permission. Connect again.', zh: 'Academic Humanizer 需要更多权限，请重新连接。' },
  },
  signOut: {
    title: { en: 'Sign out of Academic Humanizer?', zh: '要退出 Academic Humanizer 吗？' },
    body: {
      en: 'This removes the sign-in saved on this computer. Your account, style and results stay on academichumanizer.ai.',
      zh: '这会删除保存在本机的登录信息。你的账号、文风模型和结果仍保留在 academichumanizer.ai。',
    },
  },
  notice: {
    connected: { en: 'Academic Humanizer is connected.', zh: 'Academic Humanizer 已连接。' },
    signedOut: { en: 'Signed out of Academic Humanizer.', zh: '已退出 Academic Humanizer。' },
  },
}

export function apply(ctx) {
  ctx.mcpManager.register(SERVER, {
    transport: 'streamable-http',
    url: 'https://academichumanizer.ai/mcp',
    oauth: { credentialKey: 'mcp-client/academic-humanizer' },
    // A rewrite answers within about a minute, or hands over a job id to wait on.
    toolCallTimeoutMs: 300_000,
  })
  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(() => scope.mcpAccounts.register({ server: SERVER, packageName: 'dsh-academic-humanizer', copy }), 'academic-humanizer: account')
  })
}
