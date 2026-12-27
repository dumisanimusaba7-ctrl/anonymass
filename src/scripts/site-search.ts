import { onPage, reducedMotion } from './motion'
import { searchWords } from './search-words'
import { whatsappLink } from '../data/site'

// Home page search: live suggestions while typing, a placeholder that types a
// few example searches once on arrival, and arrow-key movement through the
// suggestions. Enter submits the form to the products page.

type Entry = { n: string; d: string; u: string; t: string; i: string }
const MAX = 6
const PREFIX = 'Search e.g. '

onPage(() => {
  const form = document.querySelector<HTMLFormElement>('[data-site-search]')
  if (!form) return
  const input = form.querySelector<HTMLInputElement>('[data-site-search-input]')!
  const panel = form.querySelector<HTMLElement>('[data-site-search-panel]')!
  const list = form.querySelector<HTMLUListElement>('[data-site-search-results]')!
  const all = form.querySelector<HTMLAnchorElement>('[data-site-search-all]')!
  const status = form.querySelector<HTMLElement>('[data-site-search-status]')!
  const index: Entry[] = JSON.parse(form.querySelector('[data-site-search-index]')!.textContent || '[]')

  // ---- placeholder: type each example once, end on the last one ----
  const typed = (form.dataset.typed ?? '').split('|').filter(Boolean)
  let typing = 0
  const stopTyping = () => {
    clearTimeout(typing)
    typing = -1
    input.placeholder = PREFIX + (typed.at(-1) ?? '')
  }
  if (!reducedMotion() && typed.length) {
    let word = 0
    let chars = 0
    let deleting = false
    const step = () => {
      if (typing === -1) return
      const target = typed[word]
      input.placeholder = PREFIX + target.slice(0, chars)
      let wait = deleting ? 28 : 60
      if (!deleting && chars === target.length) {
        if (word === typed.length - 1) return // finished on the last example
        deleting = true
        wait = 1100
      } else if (deleting && chars === 0) {
        deleting = false
        word++
        wait = 260
      } else chars += deleting ? -1 : 1
      typing = window.setTimeout(step, wait)
    }
    typing = window.setTimeout(step, 700)
  }

  // ---- live suggestions ----
  const links = () => [...panel.querySelectorAll<HTMLAnchorElement>('a')]
  const close = () => {
    panel.hidden = true
  }

  function render() {
    const q = input.value.trim()
    if (!q) {
      close()
      status.textContent = ''
      return
    }
    const words = searchWords(q)
    const hits = index.filter((e) => words.every((w) => e.t.includes(w)))
    list.replaceChildren(
      ...hits.slice(0, MAX).map((e) => {
        const li = document.createElement('li')
        const a = document.createElement('a')
        a.href = e.u
        const img = document.createElement('img')
        img.src = e.i
        img.alt = ''
        img.width = 40
        img.height = 40
        const text = document.createElement('span')
        const name = document.createElement('strong')
        name.textContent = e.n
        const where = document.createElement('small')
        where.textContent = e.d
        text.append(name, where)
        a.append(img, text)
        li.append(a)
        return li
      }),
    )
    if (hits.length) {
      all.href = `/products?q=${encodeURIComponent(q)}`
      all.textContent = hits.length > MAX ? `See all ${hits.length} results` : 'Open on the products page'
      status.textContent = `${hits.length} ${hits.length === 1 ? 'result' : 'results'}. Use the down arrow to choose.`
    } else {
      all.href = whatsappLink(`Hello Optima, do you supply ${q}?`)
      all.textContent = `Not listed. Ask us about “${q}” on WhatsApp`
      status.textContent = 'No results.'
    }
    panel.hidden = false
  }

  let timer = 0
  // Escape closes the list until the visitor types again.
  let dismissed = false
  const onInput = () => {
    dismissed = false
    stopTyping()
    clearTimeout(timer)
    timer = window.setTimeout(render, 90)
  }
  const onFocus = () => {
    stopTyping()
    if (input.value.trim() && !dismissed) render()
  }
  const onKey = (e: KeyboardEvent) => {
    const items = links()
    const at = items.indexOf(document.activeElement as HTMLAnchorElement)
    if (e.key === 'Escape') {
      if (!panel.hidden) {
        e.preventDefault()
        dismissed = true
        close()
        input.focus()
      }
    } else if (e.key === 'ArrowDown' && !panel.hidden && items.length) {
      e.preventDefault()
      items[Math.min(at + 1, items.length - 1)].focus()
    } else if (e.key === 'ArrowUp' && at >= 0) {
      e.preventDefault()
      at === 0 ? input.focus() : items[at - 1].focus()
    }
  }
  const onFocusOut = (e: FocusEvent) => {
    if (!form.contains(e.relatedTarget as Node)) close()
  }
  const onDocClick = (e: MouseEvent) => {
    if (!form.contains(e.target as Node)) close()
  }

  // The chip row has no visible scrollbar: let a mouse wheel move it sideways
  // while it still has room to move, then hand the wheel back to the page.
  const chips = form.querySelector<HTMLElement>('[data-site-search-examples]')
  const onWheel = (e: WheelEvent) => {
    if (!chips || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
    const max = chips.scrollWidth - chips.clientWidth
    if (max <= 0) return
    const next = Math.min(max, Math.max(0, chips.scrollLeft + e.deltaY))
    if (next === chips.scrollLeft) return
    e.preventDefault()
    chips.scrollLeft = next
  }
  chips?.addEventListener('wheel', onWheel, { passive: false })
  input.addEventListener('input', onInput)
  input.addEventListener('focus', onFocus)
  form.addEventListener('keydown', onKey)
  form.addEventListener('focusout', onFocusOut)
  document.addEventListener('click', onDocClick)

  return () => {
    stopTyping()
    clearTimeout(timer)
    chips?.removeEventListener('wheel', onWheel)
    input.removeEventListener('input', onInput)
    input.removeEventListener('focus', onFocus)
    form.removeEventListener('keydown', onKey)
    form.removeEventListener('focusout', onFocusOut)
    document.removeEventListener('click', onDocClick)
  }
})
