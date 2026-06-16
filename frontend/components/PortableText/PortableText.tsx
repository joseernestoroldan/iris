import type { PortableTextBlock } from "@/types/queryTypes"
import styles from "./PortableText.module.css"

const defaultMarks: Record<string, (text: string) => string> = {
  strong: (t) => `<strong>${t}</strong>`,
  em: (t) => `<em>${t}</em>`,
  underline: (t) => `<u>${t}</u>`,
  "strike-through": (t) => `<s>${t}</s>`,
}

function renderSpan(
  child: { _type: string; marks: string[]; text: string },
  markDefs: PortableTextBlock["markDefs"],
): string {
  if (child._type !== "span" || !child.text) return child.text || ""
  let text = child.text
  for (const mark of child.marks) {
    const def = markDefs?.find((m) => m._key === mark)
    if (def?._type === "link") {
      const href = (def as unknown as { href?: string }).href || "#"
      text = `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`
    } else if (defaultMarks[mark]) {
      text = defaultMarks[mark](text)
    }
  }
  return text
}

function renderBlock(block: PortableTextBlock, index: number) {
  const html = block.children
    .map((child) => renderSpan(child, block.markDefs))
    .join("")

  if (block.listItem === "bullet") {
    return (
      <li key={block._key || index} className={styles.listItem}>
        <span dangerouslySetInnerHTML={{ __html: html }} />
      </li>
    )
  }

  if (block.listItem === "number") {
    return (
      <li key={block._key || index} className={styles.listItem}>
        <span dangerouslySetInnerHTML={{ __html: html }} />
      </li>
    )
  }

  switch (block.style) {
    case "h1":
      return <h1 key={block._key || index} className={styles.h1} dangerouslySetInnerHTML={{ __html: html }} />
    case "h2":
      return <h2 key={block._key || index} className={styles.h2} dangerouslySetInnerHTML={{ __html: html }} />
    case "h3":
      return <h3 key={block._key || index} className={styles.h3} dangerouslySetInnerHTML={{ __html: html }} />
    case "blockquote":
      return <blockquote key={block._key || index} className={styles.blockquote} dangerouslySetInnerHTML={{ __html: html }} />
    default:
      return <p key={block._key || index} className={styles.paragraph} dangerouslySetInnerHTML={{ __html: html }} />
  }
}

const PortableText = ({ value }: { value: PortableTextBlock[] | null }) => {
  if (!value || value.length === 0) return null

  let inBulletList = false
  let inNumberList = false
  const elements: React.ReactNode[] = []

  for (let i = 0; i < value.length; i++) {
    const block = value[i]
    if (block._type !== "block") continue

    if (block.listItem === "bullet") {
      if (!inBulletList) {
        inBulletList = true
        inNumberList = false
        const items: React.ReactNode[] = []
        let j = i
        while (j < value.length && value[j].listItem === "bullet") {
          items.push(renderBlock(value[j], j))
          j++
        }
        elements.push(<ul key={`ul-${i}`} className={styles.list}>{items}</ul>)
        i = j - 1
        continue
      }
    } else if (block.listItem === "number") {
      if (!inNumberList) {
        inNumberList = true
        inBulletList = false
        const items: React.ReactNode[] = []
        let j = i
        while (j < value.length && value[j].listItem === "number") {
          items.push(renderBlock(value[j], j))
          j++
        }
        elements.push(<ol key={`ol-${i}`} className={styles.list}>{items}</ol>)
        i = j - 1
        continue
      }
    } else {
      inBulletList = false
      inNumberList = false
      elements.push(renderBlock(block, i))
    }
  }

  return <div className={styles.root}>{elements}</div>
}

export default PortableText
