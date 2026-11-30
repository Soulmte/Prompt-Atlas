import type MarkdownIt from 'markdown-it'
import container from 'markdown-it-container'

const ROLE_LABELS: Record<string, string> = {
  system: 'System',
  user: 'User',
  assistant: 'Assistant',
  context: 'Context',
  constraint: '规则',
  example: '示例',
  note: '说明'
}

const ROLE_HINTS: Record<string, string> = {
  system: '角色与约束',
  user: '用户输入',
  assistant: '期望回复',
  context: '背景材料',
  constraint: '硬性要求',
  example: '输入输出样例',
  note: '使用提示'
}

const escape = (md: MarkdownIt, value: string) => md.utils.escapeHtml(value)

const parseInfo = (info: string) => {
  const parts = info.trim().split(/\s+/)
  return { kind: parts[1] || 'user', note: parts.slice(2).join(' ') }
}

/**
 * 支持两类自定义容器：
 *
 *   ::: prompt system 角色与约束
 *   正文（正常渲染 Markdown）
 *   :::
 *
 *   ::: output markdown 实际输出的渲染效果
 *   正文（正常渲染 Markdown）
 *   :::
 *
 * 同时把正文中的 {{ 变量 }} 渲染成高亮标记，避免被 Vue 当成插值表达式。
 */
export function promptBlocks(md: MarkdownIt) {
  // VitePress 会把 Markdown 当成 Vue 模板编译，代码里的 {{ }} 会被当成插值求值。
  // 在渲染阶段把双花括号转成 HTML 实体，保证代码块与行内代码原样保留。
  const protectBraces = (html: string) =>
    html.replace(/\{\{/g, '&#123;&#123;').replace(/\}\}/g, '&#125;&#125;')

  const wrapRenderer = (name: 'code_inline' | 'fence') => {
    const original =
      md.renderer.rules[name] ??
      ((tokens: any[], idx: number) =>
        name === 'code_inline'
          ? `<code>${md.utils.escapeHtml(tokens[idx].content)}</code>`
          : `<pre><code>${md.utils.escapeHtml(tokens[idx].content)}</code></pre>`)

    md.renderer.rules[name] = (tokens: any[], idx: number, options: any, env: any, self: any) =>
      protectBraces(original(tokens, idx, options, env, self))
  }

  wrapRenderer('code_inline')
  wrapRenderer('fence')

  md.inline.ruler.before('emphasis', 'pa_variable', (state, silent) => {
    const { src, pos } = state
    if (src.charCodeAt(pos) !== 0x7b || src.charCodeAt(pos + 1) !== 0x7b) return false

    const close = src.indexOf('}}', pos + 2)
    if (close === -1) return false

    const name = src.slice(pos + 2, close).trim()
    if (!name || name.length > 32 || /[{}\n]/.test(name)) return false

    if (!silent) {
      const token = state.push('html_inline', '', 0)
      const safe = escape(md, name)
      token.content = `<span class="pa-var" data-pa-var="${safe}">${safe}</span>`
    }

    state.pos = close + 2
    return true
  })

  md.use(container, 'promptlang', {
    validate: (params: string) => params.trim().startsWith('promptlang'),
    render: (tokens: any[], idx: number) => {
      const token = tokens[idx]
      if (token.nesting === -1) return '</div>\n'

      const lang = token.info.trim().split(/\s+/)[1] === 'zh' ? 'zh' : 'en'
      return `<div class="pa-lang" data-lang="${lang}">\n`
    }
  })

  md.use(container, 'prompt', {
    validate: (params: string) => params.trim().startsWith('prompt'),
    render: (tokens: any[], idx: number) => {
      const token = tokens[idx]
      if (token.nesting === -1) return '</div></div>\n'

      const { kind, note } = parseInfo(token.info)
      const role = escape(md, kind)
      const label = escape(md, ROLE_LABELS[kind] ?? kind)
      const hint = note ? escape(md, note) : escape(md, ROLE_HINTS[kind] ?? '')

      return `<div class="pa-block pa-block--${role}">
<div class="pa-block__bar" data-pagefind-ignore>
<span class="pa-block__role">${label}</span>
${hint ? `<span class="pa-block__hint">${hint}</span>` : ''}
<button class="pa-copy" type="button" data-pa-copy="block" aria-label="复制该段内容">复制</button>
</div>
<div class="pa-block__body">
`
    }
  })

  md.use(container, 'output', {
    validate: (params: string) => params.trim().startsWith('output'),
    render: (tokens: any[], idx: number) => {
      const token = tokens[idx]
      if (token.nesting === -1) return '</div></div>\n'

      const { kind, note } = parseInfo(token.info)
      const format = escape(md, kind)
      const hint = note ? escape(md, note) : '模型输出的真实渲染效果'

      return `<div class="pa-out">
<div class="pa-out__bar" data-pagefind-ignore>
<span class="pa-out__dot" aria-hidden="true"></span>
<span class="pa-out__title">输出示例</span>
<span class="pa-out__format">${format}</span>
<span class="pa-out__hint">${escape(md, hint)}</span>
<button class="pa-copy" type="button" data-pa-copy="block" aria-label="复制输出示例">复制</button>
</div>
<div class="pa-out__body">
`
    }
  })
}
