const VARIABLE_SELECTOR = '.pa-var'

const withBraces = (node: Element) => {
  const name = node.getAttribute('data-pa-var') ?? node.textContent ?? ''
  return `{{${name}}}`
}

/** 取出区块的纯文本，并把高亮的变量还原成 {{name}} 形式。 */
export function readBlockText(root: Element): string {
  const clone = root.cloneNode(true) as Element

  clone.querySelectorAll(VARIABLE_SELECTOR).forEach((node) => {
    node.replaceWith(document.createTextNode(withBraces(node)))
  })

  // 挂到文档流里才能让 innerText 正确保留块级换行
  const host = document.createElement('div')
  host.setAttribute(
    'style',
    'position:absolute;left:-9999px;top:0;width:640px;white-space:pre-wrap;pointer-events:none'
  )
  host.appendChild(clone)
  document.body.appendChild(host)

  const text = (clone as HTMLElement).innerText ?? clone.textContent ?? ''
  host.remove()

  return text.replace(/\n{3,}/g, '\n\n').trim()
}

export async function copyText(text: string): Promise<boolean> {
  if (!text) return false

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      /* 继续走兜底方案 */
    }
  }

  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
  document.body.appendChild(area)
  area.select()

  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  return ok
}

/** 页面里所有提示词区块都带 .pa-lang 包裹；只取当前可见的那一份。 */
export function readPromptSet(): string {
  const visible = (node: Element) => {
    const host = node.closest('.pa-lang') as HTMLElement | null
    return !host || host.offsetParent !== null
  }

  return [...document.querySelectorAll('.pa-block')]
    .filter(visible)
    .map((block) => {
      const body = block.querySelector('.pa-block__body')
      return body ? readBlockText(body) : ''
    })
    .filter(Boolean)
    .join('\n\n')
}

const flash = (button: Element, ok: boolean) => {
  if (!(button instanceof HTMLElement)) return
  const original = button.dataset.paLabel ?? button.textContent ?? '复制'
  button.dataset.paLabel = original
  button.classList.add(ok ? 'is-copied' : 'is-failed')
  button.textContent = ok ? '已复制' : '复制失败'

  window.setTimeout(() => {
    button.classList.remove('is-copied', 'is-failed')
    button.textContent = original
  }, 1400)
}

/**
 * 全站事件委托：任何带 data-pa-copy 的按钮都能复制提示词。
 * - block：复制最近的 ::: prompt / ::: output 区块
 * - page / prompt-set：复制当前页可见的整份提示词（中文或英文）
 */
export function bindCopyButtons() {
  document.addEventListener('click', async (event) => {
    const target = event.target as Element | null
    const button = target?.closest?.('[data-pa-copy]')
    if (!button) return

    const mode = button.getAttribute('data-pa-copy')

    if (mode === 'page' || mode === 'prompt-set') {
      event.preventDefault()
      const ok = await copyText(readPromptSet())
      flash(button, ok)
      return
    }

    const scope = button.closest('.pa-block, .pa-out')
    if (!scope) return

    const body =
      scope instanceof HTMLElement && scope.matches('.pa-block__body, .pa-out__body')
        ? scope
        : scope.querySelector('.pa-block__body, .pa-out__body') ?? scope

    event.preventDefault()
    const ok = await copyText(readBlockText(body))
    flash(button, ok)
  })
}
