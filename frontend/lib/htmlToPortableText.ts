import type {PortableTextBlock} from '@/types/queryTypes'

let keyCounter = 0
function nextKey() {
  keyCounter++
  return `block_${keyCounter}_${Math.random().toString(36).slice(2, 8)}`
}

function isListItem(element: HTMLElement): boolean {
  return element.tagName === 'LI'
}

function getListType(element: HTMLElement): 'bullet' | 'number' | undefined {
  const parent = element.parentElement
  if (!parent) return undefined
  if (parent.tagName === 'UL') return 'bullet'
  if (parent.tagName === 'OL') return 'number'
  return undefined
}

export function htmlToPortableText(html: string): PortableTextBlock[] {
  if (!html || html === '<br>') return []

  const parser = new DOMParser()
  const doc = parser.parseFromString(
    `<div>${html}</div>`,
    'text/html',
  )
  const container = doc.body.firstElementChild
  if (!container) return []

  const blocks: PortableTextBlock[] = []

  for (const node of container.childNodes) {
    if (node.nodeType === 3) {
      const text = node.textContent?.trim()
      if (!text) continue
      blocks.push({
        _key: nextKey(),
        _type: 'block',
        children: [
          {
            _key: nextKey(),
            _type: 'span',
            marks: [],
            text,
          },
        ],
        markDefs: [],
        style: 'normal',
      })
      continue
    }

    if (node instanceof HTMLElement) {
      const tag = node.tagName.toLowerCase()

      if (tag === 'p' || tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') {
        const style = tag === 'p' ? 'normal' : tag
        blocks.push(buildBlock(node, style))
      }

      if (tag === 'ul' || tag === 'ol') {
        const listType = tag === 'ul' ? 'bullet' : 'number'
        for (const li of node.children) {
          if (li instanceof HTMLElement) {
            blocks.push(buildBlock(li, 'normal', listType))
          }
        }
      }
    }
  }

  return blocks
}

function buildBlock(
  element: HTMLElement,
  style: string,
  listItem?: 'bullet' | 'number',
): PortableTextBlock {
  const children = extractSpans(element)
  return {
    _key: nextKey(),
    _type: 'block',
    children,
    markDefs: [],
    style: style as PortableTextBlock['style'],
    ...(listItem ? {listItem} : {}),
  }
}

function extractSpans(parent: HTMLElement): PortableTextBlock['children'] {
  const children: PortableTextBlock['children'] = []

  for (const node of parent.childNodes) {
    if (node.nodeType === 3) {
      const text = node.textContent?.trim()
      if (!text) continue
      children.push({
        _key: nextKey(),
        _type: 'span',
        marks: [],
        text,
      })
      continue
    }

    if (node instanceof HTMLElement) {
      const tag = node.tagName.toLowerCase()
      const marks: string[] = []

      if (tag === 'strong' || tag === 'b') marks.push('strong')
      if (tag === 'em' || tag === 'i') marks.push('em')
      if (tag === 'u') marks.push('underline')
      if (tag === 's' || tag === 'del') marks.push('strike-through')
      if (tag === 'code') marks.push('code')

      const text = node.textContent?.trim()
      if (!text) continue

      if (marks.length > 0) {
        children.push({
          _key: nextKey(),
          _type: 'span',
          marks,
          text,
        })
      } else {
        children.push(...extractSpans(node))
      }
    }
  }

  return children
}
